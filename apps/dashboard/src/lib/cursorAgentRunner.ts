/**
 * Cursor SDK Agent Runner
 *
 * Uses @cursor/sdk to launch a local Cursor agent equipped with the
 * @playwright/mcp browser tool.  This lets the dashboard trigger exploratory
 * tests using the AI already running inside your Cursor IDE — no external
 * LLM API key required.
 *
 * Prerequisites:
 *   - Add CURSOR_API_KEY to .env.local  (cursor.com/dashboard/cloud-agents)
 */
import { writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  appendSessionLog,
  completeActiveSession,
  getActiveSession,
  updateActiveSession,
} from './activeSessions';
import { invalidatePrefix } from './sessionCache';
import type { ExplorationStartConfig, TestCredentials } from './types';

interface CursorRunConfig extends ExplorationStartConfig {
  outputDir: string;
  sessionId: string;
  viewportSize: { width: number; height: number };
  goal: string;
}

type SDKAgent = {
  send(message: string): Promise<SDKRun>;
  [Symbol.asyncDispose](): Promise<void>;
};

type SDKRun = {
  stream(): AsyncGenerator<SDKEvent, void>;
  wait(): Promise<{ status: string; result?: string }>;
};

type SDKEvent = {
  type: string;
  message?: {
    content: Array<{ type: string; text: string }>;
  };
};

export async function runCursorAgentExploration(
  runConfig: CursorRunConfig,
  credentials?: TestCredentials,
  cursorApiKey?: string,
): Promise<void> {
  const apiKey = cursorApiKey || process.env.CURSOR_API_KEY;
  if (!apiKey) {
    throw new Error(
      'CURSOR_API_KEY is not configured. ' +
      'Get your key from https://cursor.com/dashboard/cloud-agents and add it to .env.local as CURSOR_API_KEY=cursor_...',
    );
  }

  const credentialBlock = credentials?.email
    ? `\nLOGIN CREDENTIALS (use these to authenticate):\n  Email: ${credentials.email}\n  Password: ${credentials.password}\n`
    : '\nNo credentials configured — explore without login.\n';

  const prompt = `You are a senior QA automation engineer performing exploratory testing on a web application.

TASK: ${runConfig.goal}

TARGET URL: ${runConfig.baseUrl}
${credentialBlock}
ENVIRONMENT: ${runConfig.environmentId || 'staging'}
PERSONA: ${runConfig.personaId || 'anonymous visitor'}
OUTPUT DIRECTORY: ${runConfig.outputDir}
MAX STEPS: ${runConfig.maxSteps ?? 25}

INSTRUCTIONS:
1. Use the playwright MCP tools to control the browser and navigate the application.
2. Start by navigating to the target URL.
3. If credentials are provided above, perform login by:
   - Finding and filling the email/username field
   - Finding and filling the password field
   - Submitting the login form
   - Handling any OAuth redirect or 2-step login flow
4. Once logged in, explore all navigation sections related to the task goal.
5. For each bug, error, UX issue, or broken element found:
   - Take a screenshot immediately (browser_take_screenshot)
   - Save screenshot to: ${runConfig.outputDir}/screenshots/
   - Document severity: critical | high | medium | low
6. After completing the exploration, write a JSON summary to:
   ${runConfig.outputDir}/session-memory.json
   with this EXACT structure:
   {
     "status": "completed",
     "currentUrl": "<final URL>",
     "findingsCount": <total bugs/issues found>,
     "generatedTestsCount": 0,
     "summary": "<100 word summary of what was tested and found>"
   }

LOGGING (print these markers so the dashboard tracks progress in real time):
- Print "CURRENT_URL:<url>" each time you navigate to a new page
- Print "CURRENT_ACTION:<description>" when performing each action
- Print "FINDING_FOUND:<brief bug title>" each time you discover a bug or issue
- Print "STEP_COUNT:<number>" after every 5 steps

IMPORTANT RULES:
- Do NOT perform destructive actions (delete, submit irreversible forms, etc.)
- Test as a real user would — click nav items, fill forms with valid/invalid data, check error messages
- Explore thoroughly before stopping
- Screenshots are your primary evidence — take them generously

Begin the exploration now.`;

  appendSessionLog(runConfig.sessionId, '[CURSOR-AI] Initialising Cursor agent with Playwright MCP browser tools…');
  appendSessionLog(runConfig.sessionId, `[CURSOR-AI] Goal: ${runConfig.goal.slice(0, 120)}`);
  if (credentials?.email) {
    appendSessionLog(runConfig.sessionId, `[CURSOR-AI] Auth: credentials resolved for ${runConfig.personaId}`);
  }

  // Dynamic import of the SDK so it doesn't block module load if missing
  let AgentClass: { create: (opts: unknown) => Promise<SDKAgent> };
  try {
    const sdk = await import('@cursor/sdk') as unknown as {
      Agent: { create: (opts: unknown) => Promise<SDKAgent> };
    };
    AgentClass = sdk.Agent;
  } catch {
    throw new Error('@cursor/sdk is not installed. Run: npm install @cursor/sdk in apps/dashboard');
  }

  const agent = await AgentClass.create({
    apiKey,
    model: { id: 'claude-sonnet-4-5' },
    local: {
      // Run from the ai_agent workspace root so the agent sees the full project
      cwd: join(runConfig.outputDir, '../../..'),
    },
    mcpServers: {
      playwright: {
        type: 'stdio',
        command: 'npx',
        args: ['@playwright/mcp@latest', '--headless'],
        cwd: join(runConfig.outputDir, '../../..'),
      },
    },
  });

  try {
    appendSessionLog(runConfig.sessionId, '[CURSOR-AI] Agent created — sending exploration prompt…');
    const run = await agent.send(prompt);

    for await (const event of run.stream()) {
      if (event.type !== 'assistant') continue;
      const blocks = event.message?.content ?? [];
      for (const block of blocks) {
        if (block.type !== 'text') continue;
        const lines = block.text.split('\n');
        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) continue;
          appendSessionLog(runConfig.sessionId, line);
          if (line.startsWith('CURRENT_URL:')) {
            updateActiveSession(runConfig.sessionId, {
              currentUrl: line.split('CURRENT_URL:')[1]?.trim(),
            });
          }
          if (line.startsWith('CURRENT_ACTION:')) {
            updateActiveSession(runConfig.sessionId, {
              currentAction: line.split('CURRENT_ACTION:')[1]?.trim(),
            });
          }
          if (line.startsWith('STEP_COUNT:')) {
            const n = parseInt(line.split('STEP_COUNT:')[1]?.trim() || '0', 10);
            updateActiveSession(runConfig.sessionId, {
              currentAction: `Step ${n} of ${runConfig.maxSteps ?? 25}`,
            });
          }
          if (line.startsWith('FINDING_FOUND:')) {
            const existing = getActiveSession(runConfig.sessionId);
            updateActiveSession(runConfig.sessionId, {
              findingsCount: (existing?.findingsCount ?? 0) + 1,
            });
          }
        }
      }
    }

    const result = await run.wait();
    appendSessionLog(runConfig.sessionId, `[CURSOR-AI] Run finished — status: ${result.status}`);
    if (result.result) {
      appendSessionLog(runConfig.sessionId, `[CURSOR-AI] Summary: ${result.result.slice(0, 300)}`);
    }

    // Determine final counts
    const sessionState = getActiveSession(runConfig.sessionId);
    const findingsCount = sessionState?.findingsCount ?? 0;

    // Ensure session-memory.json exists (the agent may or may not have written it)
    try {
      await readFile(join(runConfig.outputDir, 'session-memory.json'), 'utf8');
    } catch {
      await writeFile(
        join(runConfig.outputDir, 'session-memory.json'),
        JSON.stringify({
          status: result.status === 'finished' ? 'completed' : 'failed',
          currentUrl: sessionState?.currentUrl ?? runConfig.baseUrl,
          findingsCount,
          generatedTestsCount: 0,
          summary: result.result?.slice(0, 500) ?? 'Cursor AI exploratory test completed.',
        }, null, 2),
      );
    }

    completeActiveSession(runConfig.sessionId, {
      status: result.status === 'finished' ? 'completed' : 'failed',
      endedAt: new Date().toISOString(),
      currentAction: 'Cursor AI exploration completed',
      findingsCount,
    });

    // Persist logs to disk so they survive the 60-second in-memory TTL
    const snapshot = getActiveSession(runConfig.sessionId);
    if (snapshot?.logs?.length) {
      await writeFile(
        join(runConfig.outputDir, 'session-logs.json'),
        JSON.stringify(snapshot.logs, null, 2),
      ).catch(() => undefined);
    }
  } finally {
    await agent[Symbol.asyncDispose]();
    invalidatePrefix('sessions');
  }
}
