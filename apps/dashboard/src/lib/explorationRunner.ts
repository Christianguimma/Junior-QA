import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  appendSessionLog,
  completeActiveSession,
  getActiveSession,
  registerActiveSession,
  updateActiveSession,
} from './activeSessions';
import { emitActivity } from './activityFeed';
import { buildGoalPlan } from './goalPlanner';
import { extractFailedSelector, generateFallbacks, buildHealingLog } from './selectorHealer';
import { invalidatePrefix } from './sessionCache';
import { workspaceRoot, defaultSettings } from './paths';
import { readEnv } from './env/envService';
import { resolveCredentials } from './credentials/resolver';
import { runCursorAgentExploration } from './cursorAgentRunner';
import type { ExplorationStartConfig, TestCredentials } from './types';

type SessionArtifactPatch = {
  status?: 'completed' | 'stopped' | 'failed';
  stopReason?: string;
  currentUrl?: string;
  findingsCount?: number;
  generatedTestsCount?: number;
};

const viewportSizes = {
  mobile:  { width: 390,  height: 844  },
  tablet:  { width: 768,  height: 1024 },
  desktop: { width: 1440, height: 900  },
};

/** Quick pre-flight: check the URL is reachable before spawning a Playwright process */
async function preflightCheck(url: string): Promise<{ ok: boolean; message: string }> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (res.status >= 500) {
      return { ok: false, message: `Server error ${res.status} — the cluster may be down.` };
    }
    return { ok: true, message: `Reachable (HTTP ${res.status})` };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes('abort')) return { ok: false, message: 'Timed out after 8 s — is the cluster URL correct?' };
    return { ok: false, message: `Unreachable: ${msg}` };
  }
}

export async function startExploration(config: ExplorationStartConfig) {
  // ── Pre-flight ─────────────────────────────────────────────────────────────
  const preflight = await preflightCheck(config.baseUrl);
  if (!preflight.ok) {
    throw new Error(`Pre-flight failed for ${config.baseUrl}: ${preflight.message}`);
  }

  const sessionId = `dashboard-${Date.now()}`;
  emitActivity({
    type: 'session',
    severity: 'info',
    message: `Session started: ${config.goalDescription?.slice(0, 60) || sessionId}`,
    detail: `${config.environmentId} · ${config.personaId}`,
    href: `/sessions/${sessionId}`,
  });

  const settings = defaultSettings();
  const outputDir = join(settings.reportsDirectory, 'runs', sessionId);
  await mkdir(outputDir, { recursive: true });
  await mkdir(join(outputDir, 'snapshots'), { recursive: true });

  // ── Resolve credentials ────────────────────────────────────────────────────
  const credResult = config.credentials?.email
    ? config.credentials
    : await resolveCredentials(config.personaId);
  const credentials: TestCredentials | undefined = credResult ?? undefined;

  // ── Goal plan ──────────────────────────────────────────────────────────────
  const goalPlan = config.goalDescription
    ? buildGoalPlan(config.goalDescription, config)
    : null;

  if (goalPlan) {
    await writeFile(join(outputDir, 'goal-plan.json'), JSON.stringify(goalPlan, null, 2));
  }

  const runConfig = {
    ...config,
    goal: goalPlan?.promptDirective || config.goalDescription || 'Explore the application with non-destructive actions.',
    outputDir,
    sessionId,
    viewportSize: viewportSizes[config.viewport],
    snapshotsDir: join(outputDir, 'snapshots'),
    captureSnapshots: config.visualIntelligenceEnabled,
    // Include credentials so the harness can perform login
    // (password is NOT written to run-config.json that goes to disk)
    credentials: credentials ? { email: credentials.email } : undefined,
  };

  // Write run-config without password for security
  await writeFile(join(outputDir, 'run-config.json'), JSON.stringify(runConfig, null, 2));

  const credentialsResolved = Boolean(credentials?.email && credentials?.password);
  registerActiveSession({
    id: sessionId,
    goalId: `dashboard-exploration-${sessionId}`,
    goalName: config.goalDescription || 'Dashboard exploration',
    status: 'running',
    startedAt: new Date().toISOString(),
    environment: config.environmentId,
    persona: config.personaId,
    browser: config.browser,
    viewport: config.viewport,
    baseUrl: config.baseUrl,
    currentUrl: config.baseUrl,
    currentAction: 'Starting…',
    findingsCount: 0,
    generatedTestsCount: 0,
    config,
    logs: [
      `[PLAN] ${goalPlan ? `Goal plan: ${goalPlan.activeCapabilities.length} capabilities active — ${goalPlan.activeCapabilities.join(', ')}` : 'Running with default exploration goal'}`,
      `[AUTH] Credentials: ${credentialsResolved ? `✓ resolved for ${config.personaId} on ${config.environmentId}` : '✗ not configured — agent will explore without login'}`,
    ],
    outputDir,
  });

  runExplorationProcess(runConfig as unknown as ExplorationStartConfig & { outputDir: string; sessionId: string; viewportSize: { width: number; height: number }; goal: string }, credentials).catch((error) => {
    appendSessionLog(sessionId, `Runner error: ${error instanceof Error ? error.message : String(error)}`);
    completeActiveSession(sessionId, { status: 'failed', currentAction: 'Failed' });
    invalidatePrefix('sessions');
  });

  return sessionId;
}

async function runExplorationProcess(
  runConfig: ExplorationStartConfig & {
    outputDir: string;
    sessionId: string;
    viewportSize: { width: number; height: number };
    goal: string;
  },
  credentials?: TestCredentials,
) {
  const root = workspaceRoot();
  const scriptPath = join(root, 'apps', 'dashboard', 'scripts', 'run-exploration.mjs');

  if (!runConfig.baseUrl) throw new Error('run-config missing baseUrl');
  if (!runConfig.sessionId) throw new Error('run-config missing sessionId');

  appendSessionLog(runConfig.sessionId, `[RUNNER] Spawning exploration worker. Target: ${runConfig.baseUrl}`);
  appendSessionLog(runConfig.sessionId, '[BROWSER] Opening headed Chromium window for live exploration');
  if (runConfig.goalDescription) {
    appendSessionLog(runConfig.sessionId, `[GOAL] ${runConfig.goalDescription.slice(0, 120)}`);
  }

  // ── Resolve active AI provider from .env.local ──────────────────────────────
  let llmProvider = 'mock';
  let llmModel = '';
  let llmApiKey: string | undefined;

  const env = await readEnv().catch(() => ({} as Record<string, string>));
  const configuredProvider = (env['AI_PROVIDER'] || '').toLowerCase();
  const validProviders = ['gemini', 'openai', 'claude', 'azure-openai', 'ollama', 'openrouter', 'cursor'];
  llmProvider = validProviders.includes(configuredProvider) ? configuredProvider : 'gemini';

  // ── Cursor SDK path: hand off to cursorAgentRunner and return early ──────────
  if (llmProvider === 'cursor') {
    const cursorApiKey = env['CURSOR_API_KEY'];
    appendSessionLog(runConfig.sessionId, `[AI] Provider: cursor — using Cursor SDK with Playwright MCP browser tools`);
    await runCursorAgentExploration(runConfig as unknown as Parameters<typeof runCursorAgentExploration>[0], credentials, cursorApiKey);
    return;
  }
  llmModel = env['AI_MODEL'] || (() => {
    switch (llmProvider) {
      case 'gemini':       return env['GEMINI_MODEL']            ?? 'gemini-2.0-flash';
      case 'openai':       return env['OPENAI_MODEL']            ?? 'gpt-4o-mini';
      case 'claude':       return env['ANTHROPIC_MODEL']         ?? 'claude-3-5-haiku-latest';
      case 'azure-openai': return env['AZURE_OPENAI_DEPLOYMENT'] ?? 'gpt-4o';
      case 'ollama':       return env['OLLAMA_MODEL']            ?? 'llama3';
      case 'openrouter':   return env['OPENROUTER_MODEL']        ?? 'openai/gpt-4o-mini';
      default:             return 'mock-reasoning-v1';
    }
  })();
  switch (llmProvider) {
    case 'gemini':       llmApiKey = env['GEMINI_API_KEY'];       break;
    case 'openai':       llmApiKey = env['OPENAI_API_KEY'];       break;
    case 'claude':       llmApiKey = env['ANTHROPIC_API_KEY'];    break;
    case 'azure-openai': llmApiKey = env['AZURE_OPENAI_API_KEY']; break;
    case 'openrouter':   llmApiKey = env['OPENROUTER_API_KEY'];   break;
    case 'ollama':       llmApiKey = undefined;                   break;
  }
  if (llmApiKey || llmProvider === 'ollama') {
    appendSessionLog(runConfig.sessionId, `[AI] Provider: ${llmProvider} — model: ${llmModel}`);
  } else {
    appendSessionLog(runConfig.sessionId, `[AI] No API key for ${llmProvider} — agent will use mock planner`);
    llmProvider = 'mock';
  }

  // Build full config including credentials and LLM provider for the harness (env var only, not on disk)
  const fullConfig = {
    ...runConfig,
    credentials: credentials ? { email: credentials.email, password: credentials.password } : undefined,
    llmProvider,
    llmModel,
    llmApiKey,
  };

  const runDurationMs = (runConfig.maxDurationMinutes || 10) * 60 * 1000;
  const watchdogMs = Math.max(runDurationMs + 90_000, runDurationMs * 1.15);
  let child: ReturnType<typeof spawn>;
  let timedOut = false;

  function signalProcessTree(signal: NodeJS.Signals) {
    if (!child.pid) return;
    try {
      process.kill(-child.pid, signal);
    } catch {
      try { child.kill(signal); } catch { /* already gone */ }
    }
  }

  await new Promise<void>((resolve, reject) => {
    child = spawn(process.execPath, [scriptPath], {
      cwd: root,
      detached: true,
      env: {
        ...process.env,
        EXPLORATION_RUN_CONFIG: JSON.stringify(fullConfig),
        HEADLESS: 'true',
        AI_AGENT_SLOWMO: '0',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    // Store PID so the kill API can signal this process
    if (child.pid) {
      updateActiveSession(runConfig.sessionId, { pid: child.pid });
    }

    const watchdog = setTimeout(() => {
      timedOut = true;
      appendSessionLog(runConfig.sessionId, `[WATCHDOG] Session exceeded ${runConfig.maxDurationMinutes}min limit — sending SIGTERM`);
      signalProcessTree('SIGTERM');
      setTimeout(() => {
        if (!child.killed) {
          appendSessionLog(runConfig.sessionId, '[WATCHDOG] Force stopping Playwright process tree');
          signalProcessTree('SIGKILL');
        }
      }, 5000).unref();
    }, watchdogMs);

    let stepCount = 0;

    child.stdout?.on('data', (chunk) => {
      const message = chunk.toString().trim();
      if (!message) return;
      appendSessionLog(runConfig.sessionId, message);

      if (message.includes('CURRENT_URL:')) {
        updateActiveSession(runConfig.sessionId, { currentUrl: message.split('CURRENT_URL:')[1]?.trim() });
      }
      if (message.includes('CURRENT_ACTION:')) {
        updateActiveSession(runConfig.sessionId, { currentAction: message.split('CURRENT_ACTION:')[1]?.trim() });
      }
      if (message.includes('STEP_COUNT:')) {
        stepCount = parseInt(message.split('STEP_COUNT:')[1]?.trim() || '0', 10);
        updateActiveSession(runConfig.sessionId, { currentAction: `Step ${stepCount} of ${runConfig.maxSteps}` });
      }
      if (message.includes('FINDING_FOUND:')) {
        const existing = getActiveSession(runConfig.sessionId);
        updateActiveSession(runConfig.sessionId, { findingsCount: (existing?.findingsCount ?? 0) + 1 });
      }
      if (message.includes('TEST_GENERATED:')) {
        const existing = getActiveSession(runConfig.sessionId);
        updateActiveSession(runConfig.sessionId, { generatedTestsCount: (existing?.generatedTestsCount ?? 0) + 1 });
      }

      // Self-healing selector detection
      if (
        message.toLowerCase().includes('unable to locate') ||
        message.toLowerCase().includes('no element found') ||
        (message.toLowerCase().includes('selector') && message.toLowerCase().includes('fail'))
      ) {
        const failedSelector = extractFailedSelector(message);
        if (failedSelector) {
          const fallbacks = generateFallbacks(failedSelector);
          if (fallbacks.length) {
            appendSessionLog(runConfig.sessionId, buildHealingLog(failedSelector, fallbacks[0], 'text'));
            updateActiveSession(runConfig.sessionId, {
              currentAction: `Self-healing selector: ${failedSelector.slice(0, 40)}`,
            });
          }
        }
      }
    });

    child.stderr?.on('data', (chunk) => {
      const msg = chunk.toString().trim();
      if (msg) appendSessionLog(runConfig.sessionId, `[stderr] ${msg}`);
    });

    child.on('close', async (code) => {
      clearTimeout(watchdog);
      appendSessionLog(runConfig.sessionId, `[RUNNER] Process exited with code ${code}`);
      if (code !== 0 && !timedOut) {
        await ensureFailedSessionMemory(
          runConfig.outputDir,
          runConfig.sessionId,
          `Exploration process failed with code ${code}`,
          runConfig.baseUrl,
        ).catch(() => undefined);
      }
      const artifactPatch: SessionArtifactPatch = await readSessionArtifactPatch(runConfig.outputDir).catch(() => ({}));
      const finalStatus = timedOut ? 'stopped' : code === 0 ? (artifactPatch.status || 'completed') : 'failed';
      completeActiveSession(runConfig.sessionId, {
        ...artifactPatch,
        status: finalStatus,
        endedAt: new Date().toISOString(),
        currentAction:
          timedOut
            ? 'Stopped: maximum duration reached'
            : finalStatus === 'stopped'
              ? artifactPatch.stopReason || 'Stopped early'
              : finalStatus === 'completed'
                ? 'Completed'
                : `Failed (exit ${code})`,
      });
      // Persist logs to disk so they survive the 60-second in-memory TTL
      const sessionSnapshot = getActiveSession(runConfig.sessionId);
      if (sessionSnapshot?.logs?.length) {
        await writeFile(
          join(runConfig.outputDir, 'session-logs.json'),
          JSON.stringify(sessionSnapshot.logs, null, 2),
        ).catch(() => undefined);
      }
      invalidatePrefix('sessions');
      if (code === 0 || timedOut) resolve();
      else reject(new Error(`Exploration process failed with code ${code}`));
    });
  });
}

async function ensureFailedSessionMemory(
  outputDir: string,
  sessionId: string,
  stopReason: string,
  currentUrl?: string,
) {
  try {
    await readFile(join(outputDir, 'session-memory.json'), 'utf8');
    return;
  } catch {
    await writeFile(
      join(outputDir, 'session-memory.json'),
      JSON.stringify({
        sessionId,
        goalId: `castingportal-${sessionId}`,
        status: 'failed',
        savedAt: new Date().toISOString(),
        stopReason,
        currentUrl,
        memoryNotes: [stopReason],
        findingsCount: 0,
        generatedTestsCount: 0,
        generatedTests: [],
      }, null, 2),
    );
  }
}

async function readSessionArtifactPatch(outputDir: string): Promise<SessionArtifactPatch> {
  const raw = JSON.parse(await readFile(join(outputDir, 'session-memory.json'), 'utf8')) as {
    status?: string;
    stopReason?: string;
    currentUrl?: string;
    findingsCount?: number;
    generatedTestsCount?: number;
  };

  return {
    status: raw.status === 'stopped' || raw.status === 'failed' || raw.status === 'completed' ? raw.status : undefined,
    stopReason: raw.stopReason,
    currentUrl: raw.currentUrl,
    findingsCount: raw.findingsCount,
    generatedTestsCount: raw.generatedTestsCount,
  };
}
