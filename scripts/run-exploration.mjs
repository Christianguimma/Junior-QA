#!/usr/bin/env node
/**
 * Run live browser exploration via Playwright test harness (avoids tsx page.evaluate issues).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const castingPortalRoot = join(root, '..');

function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

function resolveCastingPortalBaseUrl() {
  if (process.env.EXPLORATORY_BASE_URL) return process.env.EXPLORATORY_BASE_URL;
  if (process.env.AI_BASE_URL) return process.env.AI_BASE_URL;

  const territory = (process.env.TERRITORY || 'US').toUpperCase();
  const runEnv = (process.env.RUN_ENV || 'LOCAL').toUpperCase();
  const key = runEnv === 'PROD' ? `${territory}_PROD_LOGIN_URL` : `${territory}_LOGIN_URL`;
  return process.env[key] || 'https://demo.playwright.dev/todomvc';
}

function allowedDomainsFor(url) {
  if (process.env.EXPLORATORY_ALLOWED_DOMAINS) {
    return process.env.EXPLORATORY_ALLOWED_DOMAINS.split(',').map((item) => item.trim()).filter(Boolean);
  }
  if (process.env.AI_ALLOWED_DOMAINS) {
    return process.env.AI_ALLOWED_DOMAINS.split(',').map((item) => item.trim()).filter(Boolean);
  }
  try {
    const host = new URL(url).hostname;
    return [host, 'auth-uat.ep.com', 'auth.ep.com'];
  } catch {
    return [];
  }
}

function findPlaywrightErrorContext(outputDir) {
  try {
    const entries = readdirSync(outputDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const filePath = join(outputDir, entry.name, 'error-context.md');
      if (existsSync(filePath)) return filePath;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function summarizePlaywrightFailure(outputDir, fallback) {
  const contextPath = findPlaywrightErrorContext(outputDir);
  if (!contextPath) return fallback;

  const context = readFileSync(contextPath, 'utf8');
  const details = context.match(/# Error details\s+```([\s\S]*?)```/);
  const firstError = details?.[1]?.trim().split('\n').find(Boolean);
  return firstError || fallback;
}

loadEnvFile(join(castingPortalRoot, '.env.local'));
loadEnvFile(join(castingPortalRoot, '.env'));
loadEnvFile(join(root, '.env.local'));
loadEnvFile(join(root, '.env'));

const raw = process.env.EXPLORATION_RUN_CONFIG;
const sessionId = `castingportal-${Date.now()}`;
const baseUrl = resolveCastingPortalBaseUrl();

let runConfig = raw
  ? JSON.parse(raw)
  : {
      baseUrl,
      targetUrl: process.env.EXPLORATORY_TARGET_URL,
      goal: process.env.EXPLORATORY_GOAL || process.env.AI_GOAL || 'Explore the Casting Portal login and primary navigation with non-destructive actions.',
      environmentId: process.env.EXPLORATORY_ENVIRONMENT_ID || 'staging',
      personaId: 'anonymous-visitor',
      maxSteps: Number(process.env.EXPLORATORY_MAX_STEPS || process.env.AI_MAX_ACTIONS || 8),
      maxDurationMinutes: Number(process.env.EXPLORATORY_MAX_DURATION_MINUTES || 5),
      outputDir: join(root, 'reports/exploratory/runs', sessionId),
      sessionId,
      viewportSize: { width: 1440, height: 900 },
      allowedDomains: allowedDomainsFor(baseUrl),
      multiAgentEnabled: true,
      reasoningEnabled: Boolean(process.env.GEMINI_API_KEY),
    };

// Validate required fields before spawning
if (!runConfig.baseUrl) { console.error('[FATAL] EXPLORATION_RUN_CONFIG missing baseUrl'); process.exit(1); }
if (!runConfig.sessionId) { console.error('[FATAL] EXPLORATION_RUN_CONFIG missing sessionId'); process.exit(1); }

// Use structured goal directive if provided by the dashboard goal planner
if (runConfig.goal) {
  console.log(`[GOAL] ${runConfig.goal.slice(0, 200).replace(/\n/g, ' ')}`);
}

// Log active capabilities so the dashboard can display them
const activeCapabilities = [
  runConfig.accessibilityAuditEnabled && '♿ Accessibility',
  runConfig.visualIntelligenceEnabled && '📸 Screenshots',
  runConfig.networkIntelligenceEnabled && '📡 Network',
  runConfig.generateTests && '🧪 Test generation',
  runConfig.securitySmokeEnabled && '🔒 Security smoke',
  runConfig.storageAuditEnabled && '🍪 Storage audit',
  runConfig.authStateValidationEnabled && '🔑 Auth validation',
  runConfig.performanceMonitoringEnabled && '⚡ Performance',
  runConfig.brokenLinkDetectionEnabled && '🔗 Broken links',
  runConfig.formValidationEnabled && '📋 Form validation',
  runConfig.consoleErrorCaptureEnabled && '🖥️ Console errors',
  runConfig.keyboardNavigationEnabled && '⌨️ Keyboard nav',
  runConfig.multiViewportEnabled && '📱 Multi-viewport',
  runConfig.apiContractValidationEnabled && '📊 API contracts',
  runConfig.learningEnabled && '🧠 Learning',
  runConfig.recoveryEnabled && '🔧 Self-healing',
].filter(Boolean);

if (activeCapabilities.length) {
  console.log(`[CAPABILITIES] ${activeCapabilities.join(' · ')}`);
}

// Emit structured signals so the dashboard runner can parse them
console.log(`CURRENT_ACTION:Initialising exploration for ${runConfig.baseUrl}`);
console.log(`CURRENT_URL:${runConfig.baseUrl}`);

mkdirSync(runConfig.outputDir, { recursive: true });
writeFileSync(join(runConfig.outputDir, 'run-config.json'), JSON.stringify({
  ...runConfig,
  credentials: runConfig.credentials?.email ? { email: runConfig.credentials.email } : undefined,
}, null, 2));

const recordVideo = runConfig.visualIntelligenceEnabled !== false;
const videoOutputDir = runConfig.outputDir || join(root, 'reports/exploratory/runs', runConfig.sessionId || 'unknown');

const result = spawnSync(
  'npx',
  [
    'playwright', 'test',
    'tests/exploratory/live-browser-exploration.harness.spec.ts',
    '--project=chromium',
    `--output=${videoOutputDir}`,
  ],
  {
    cwd: root,
    env: {
      ...process.env,
      EXPLORATION_RUN_CONFIG: JSON.stringify(runConfig),
      HEADLESS: process.env.HEADLESS ?? 'true',
      RECORD_VIDEO: recordVideo ? 'true' : 'false',
      SESSION_OUTPUT_DIR: videoOutputDir,
    },
    stdio: 'inherit',
  },
);

const exitCode = result.status ?? 1;
if (exitCode !== 0 && !existsSync(join(runConfig.outputDir, 'session-memory.json'))) {
  const stopReason = summarizePlaywrightFailure(
    runConfig.outputDir,
    result.error?.message || `Playwright exploration exited with code ${exitCode}`,
  );
  writeFileSync(
    join(runConfig.outputDir, 'session-memory.json'),
    JSON.stringify({
      sessionId: runConfig.sessionId,
      goalId: `castingportal-${runConfig.sessionId}`,
      status: 'failed',
      savedAt: new Date().toISOString(),
      stopReason,
      currentUrl: runConfig.baseUrl,
      memoryNotes: [stopReason],
      findingsCount: 0,
      generatedTestsCount: 0,
      generatedTests: [],
    }, null, 2),
  );
}

process.exit(exitCode);
