import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { defaultExplorationConfig } from '../../src/config/defaultConfig';
import { loadProjectEnv, resolveActiveLlmProvider, resolveActiveLlmApiKeyForProvider, resolveActiveLlmModel } from '../../src/config/loadEnv';
import { PlaywrightBrowserClient } from '../../src/executor/playwrightBrowserClient';
import { PlaywrightMcpExecutor } from '../../src/executor/mcpExecutor';
import { BasicHeuristicEngine } from '../../src/heuristics/basicHeuristics';
import { MultiAgentCoordinator, resolveMultiAgentConfig } from '../../src/multi-agent';
import { ExploratoryOrchestrator } from '../../src/orchestrator/exploratoryOrchestrator';
import { RiskBasedPlanner } from '../../src/planner/riskBasedPlanner';
import { BugReporter } from '../../src/reporting/bugReporter';
import { MarkdownReporter } from '../../src/reporting/markdownReporter';
import { createDefaultSpecialistAgents } from '../../src/roles';
import { VerifiedFlowTestGenerator } from '../../src/test-generator/verifiedFlowTestGenerator';
import type { ExplorationGoal } from '../../src/types';
import { BasicValidator } from '../../src/validator/basicValidator';

loadProjectEnv(process.cwd());

/** Full shape of the run config passed from the dashboard */
interface DashboardRunConfig {
  baseUrl: string;
  targetUrl?: string;
  environmentId?: string;
  personaId?: string;
  maxSteps?: number;
  maxDurationMinutes?: number;
  outputDir: string;
  sessionId: string;
  viewportSize?: { width: number; height: number };
  allowedDomains?: string[];
  forbiddenActions?: string[];
  stopConditions?: typeof defaultExplorationConfig.stopConditions;
  goal?: string;
  goalDescription?: string;
  reasoningEnabled?: boolean;
  multiAgentEnabled?: boolean;
  /** Login credentials — injected by explorationRunner, never written to disk */
  credentials?: { email: string; password: string };

  // ── Core capabilities ──────────────────────────────────────────────
  /** Capture a screenshot after every navigation step */
  visualIntelligenceEnabled?: boolean;
  /** Monitor XHR/fetch; flag 4xx/5xx and slow responses */
  networkIntelligenceEnabled?: boolean;
  /** Run WCAG 2.1 checks on every page */
  accessibilityAuditEnabled?: boolean;
  /** Generate a Playwright test file for every critical flow */
  generateTests?: boolean;

  // ── Security ───────────────────────────────────────────────────────
  /** Run SecuritySmokeAgent: XSS, open redirects, exposed tokens */
  securitySmokeEnabled?: boolean;
  /** Inspect localStorage, sessionStorage, cookie security flags */
  storageAuditEnabled?: boolean;
  /** Validate auth tokens, protected routes, session expiry */
  authStateValidationEnabled?: boolean;

  // ── Performance ────────────────────────────────────────────────────
  /** Record Navigation Timing, LCP, CLS, flag slow pages */
  performanceMonitoringEnabled?: boolean;
  /** Check every <a href> for 404s */
  brokenLinkDetectionEnabled?: boolean;

  // ── Coverage ───────────────────────────────────────────────────────
  /** Submit forms with empty, invalid, and boundary values */
  formValidationEnabled?: boolean;
  /** Capture and report all console.error / unhandled rejections */
  consoleErrorCaptureEnabled?: boolean;
  /** Tab through all interactive elements; verify focus indicators */
  keyboardNavigationEnabled?: boolean;
  /** Re-run at mobile → tablet → desktop and compare */
  multiViewportEnabled?: boolean;

  // ── Advanced ──────────────────────────────────────────────────────
  /** Validate API response schemas */
  apiContractValidationEnabled?: boolean;
  /** Persist learned routes and patterns across sessions */
  learningEnabled?: boolean;
  /** Self-heal failing selectors */
  recoveryEnabled?: boolean;

  // ── LLM / AI provider — set by explorationRunner, not the dashboard UI ──
  llmProvider?: string;
  llmModel?: string;
  llmApiKey?: string;
}

async function fillFirstVisible(page: Page, selectors: string[], value: string): Promise<boolean> {
  for (const selector of selectors) {
    const locator = page.locator(selector).first();
    try {
      await locator.waitFor({ state: 'visible', timeout: 3000 });
      await locator.fill(value, { timeout: 3000 });
      return true;
    } catch {
      // Try the next common auth selector.
    }
  }
  return false;
}

async function clickFirstVisible(page: Page, selectors: string[]): Promise<boolean> {
  for (const selector of selectors) {
    const locator = page.locator(selector).first();
    try {
      await locator.waitFor({ state: 'visible', timeout: 3000 });
      await locator.click({ timeout: 3000 });
      return true;
    } catch {
      // Try the next common auth selector.
    }
  }
  return false;
}

async function openAuthEntry(page: Page, selectors: string[]): Promise<boolean> {
  if (await clickFirstVisible(page, selectors)) {
    return true;
  }

  const authHref = await page
    .locator('a')
    .evaluateAll((links) => {
      const authLink = links.find((link) => {
        const text = (link.textContent || '').toLowerCase();
        const href = link.getAttribute('href') || '';
        return (
          text.includes('log in') ||
          text.includes('login') ||
          text.includes('sign in') ||
          href.includes('auth-uat.ep.com') ||
          href.includes('/as/authorize')
        );
      });
      return authLink?.getAttribute('href') || '';
    })
    .catch(() => '');

  if (!authHref) {
    return false;
  }

  await page.goto(new URL(authHref, page.url()).toString(), { waitUntil: 'domcontentloaded', timeout: 30000 });
  return true;
}

const namedNavigationSections = [
  { key: 'diary', label: 'Diary', path: '/my/diary' },
  { key: 'payments', label: 'Payments', path: '/my/payments' },
  { key: 'schedule', label: 'Schedule', path: '/my/schedule' },
  { key: 'contracts', label: 'Contracts', path: '/my/contracts' },
  { key: 'inbox', label: 'Inbox', path: '/messages' },
] as const;

function requestedNavigationSections(goalText: string) {
  const normalized = goalText.toLowerCase();
  return namedNavigationSections.filter((section) => normalized.includes(section.key));
}

async function runRequestedNavigationSweep(page: Page, runConfig: DashboardRunConfig, sections: ReturnType<typeof requestedNavigationSections>) {
  if (!sections.length) return [];

  const screenshotsDir = join(runConfig.outputDir, 'section-sweep');
  await mkdir(screenshotsDir, { recursive: true });

  const results: Array<{
    section: string;
    targetUrl: string;
    finalUrl: string;
    title: string;
    status: 'visited' | 'blocked' | 'error';
    issue?: string;
    screenshotPath?: string;
  }> = [];
  const baseOrigin = new URL(runConfig.baseUrl).origin;

  for (const [index, section] of sections.entries()) {
    const targetUrl = new URL(section.path, baseOrigin).toString();
    console.log(`CURRENT_ACTION:Checking ${section.label} navigation`);

    try {
      await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => undefined);
      await page.waitForTimeout(750);

      const finalUrl = page.url();
      const title = await page.title().catch(() => '');
      const bodyText = await page.locator('body').innerText({ timeout: 5000 }).catch(() => '');
      const screenshotPath = join(screenshotsDir, `${String(index + 1).padStart(2, '0')}-${section.key}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true }).catch(() => undefined);

      let issue: string | undefined;
      if (/\/login|auth-uat\.ep\.com|auth\.ep\.com/i.test(finalUrl)) {
        issue = `${section.label} redirected to authentication.`;
      } else if (/403|forbidden|unauthori[sz]ed|permission denied|access denied/i.test(`${title}\n${bodyText}`)) {
        issue = `${section.label} displayed a permission or access error.`;
      } else if (/404|not found|500|server error|something went wrong/i.test(`${title}\n${bodyText}`)) {
        issue = `${section.label} displayed an error page.`;
      }

      if (issue) console.log(`FINDING_FOUND:${issue}`);
      console.log(`CURRENT_URL:${finalUrl}`);
      results.push({
        section: section.label,
        targetUrl,
        finalUrl,
        title,
        status: issue ? 'blocked' : 'visited',
        issue,
        screenshotPath,
      });
    } catch (error) {
      const issue = `${section.label} navigation failed: ${error instanceof Error ? error.message : String(error)}`;
      console.log(`FINDING_FOUND:${issue}`);
      results.push({
        section: section.label,
        targetUrl,
        finalUrl: page.url(),
        title: await page.title().catch(() => ''),
        status: 'error',
        issue,
      });
    }
  }

  await writeFile(join(runConfig.outputDir, 'section-sweep.json'), JSON.stringify(results, null, 2));
  return results;
}

test('live browser exploration harness', async ({ page }) => {
  const raw = process.env.EXPLORATION_RUN_CONFIG;
  test.skip(!raw, 'Set EXPLORATION_RUN_CONFIG to run live exploration.');

  const runConfig = JSON.parse(raw) as DashboardRunConfig;
  // Auth through the staging identity provider can take a couple of minutes on
  // its own. Keep the configured duration as the exploration budget, then add a
  // setup/reporting buffer so slow login does not end the Playwright test just
  // as exploration begins.
  const setupBufferMinutes = runConfig.credentials?.email ? 7 : 3;
  test.setTimeout(Math.max(8 * 60_000, (runConfig.maxDurationMinutes ?? 10) * 60_000 + setupBufferMinutes * 60_000));

  await mkdir(runConfig.outputDir, { recursive: true });
  await page.setViewportSize(runConfig.viewportSize || { width: 1440, height: 900 });

  // Navigate and wait for the SPA to hydrate before attempting login
  await page.goto(runConfig.baseUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  // Extra wait for React/Angular SPAs — allows client-side routing to settle
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => undefined);
  console.log(`CURRENT_URL:${page.url()}`);
  console.log('CURRENT_ACTION:Page loaded — checking for login');

  const baseUrl = runConfig.baseUrl;

  // ── Automatic login when credentials are provided ─────────────────────────
  if (runConfig.credentials?.email && runConfig.credentials?.password) {
    console.log(`CURRENT_ACTION:Logging in as ${runConfig.credentials.email}`);
    try {
      // Try common login form patterns
      const emailSelectors = [
        'input[type="email"]',
        'input[name="email"]',
        'input[name="username"]',
        'input[name="identifier"]',
        'input[id*="email" i]',
        'input[id*="user" i]',
        'input[id*="identifier" i]',
        'input[autocomplete="username"]',
        'input[placeholder*="email" i]',
        'input[placeholder*="username" i]',
      ];
      const passwordSelectors = [
        'input[type="password"]',
        'input[name="password"]',
        'input[id*="pass" i]',
        'input[autocomplete="current-password"]',
      ];
      const submitSelectors = [
        '#btnSignon',
        'button[id*="signon" i]',
        'button[id*="signin" i]',
        'button[name*="signon" i]',
        'button[type="submit"]',
        'input[type="submit"]',
        'button:has-text("Log in")',
        'button:has-text("Sign in")',
        'button:has-text("Login")',
        'button:has-text("Continue")',
        '[data-testid*="login" i]',
        '[data-testid*="submit" i]',
      ];
      const authEntrySelectors = [
        'a:has-text("Log In")',
        'a:has-text("Login")',
        'a:has-text("Sign in")',
        'a[href*="auth-uat.ep.com"]',
        'a[href*="/as/authorize"]',
      ];

      // Try email field directly first (form-based login)
      let emailFilled = await fillFirstVisible(page, emailSelectors, runConfig.credentials.email);

      if (!emailFilled) {
        // SPA may need time to render login form — wait up to 5 s for any email input
        await page.waitForSelector(emailSelectors.join(', '), { timeout: 5000 }).catch(() => undefined);
        emailFilled = await fillFirstVisible(page, emailSelectors, runConfig.credentials.email);
      }

      if (!emailFilled) {
        // Try OAuth entry link (e.g. "Log In" button → auth-uat.ep.com)
        const openedAuth = await openAuthEntry(page, authEntrySelectors);
        if (openedAuth) {
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => undefined);
          await page.waitForTimeout(1500);
          console.log(`CURRENT_URL:${page.url()}`);
          emailFilled = await fillFirstVisible(page, emailSelectors, runConfig.credentials.email);
        }
      }

      if (emailFilled) {
        let passwordFilled = await fillFirstVisible(page, passwordSelectors, runConfig.credentials.password);

        if (!passwordFilled) {
          const advancedToPassword = await clickFirstVisible(page, submitSelectors);
          if (advancedToPassword) {
            await page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => undefined);
            await page.waitForTimeout(1000);
            console.log(`CURRENT_URL:${page.url()}`);
            passwordFilled = await fillFirstVisible(page, passwordSelectors, runConfig.credentials.password);
          }
        }

        if (passwordFilled) {
          const submitted = await clickFirstVisible(page, submitSelectors);
          if (submitted) {
            await page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => undefined);
            await page
              .waitForURL((url) => !url.hostname.includes('auth-uat.ep.com') && !url.hostname.includes('auth.ep.com'), {
                timeout: 30000,
              })
              .catch(() => undefined);
          }
        } else {
          console.log('[AUTH] Password field not found after username step — proceeding without authenticated state');
        }

        // Wait a moment for auth to complete
        await page.waitForTimeout(2000);
        const intermediateText = await page.locator('body').innerText({ timeout: 5000 }).catch(() => '');
        if (/successfully signed in|manage authentication methods|set(?:ting)? up.+authentication/i.test(intermediateText)) {
          const continued = await clickFirstVisible(page, [
            'button:has-text("Continue")',
            'a:has-text("Continue")',
            '#btnSignon',
            'button[type="submit"]',
            'input[type="submit"]',
          ]);
          if (continued) {
            await page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => undefined);
            await page
              .waitForURL((url) => !url.hostname.includes('auth-uat.ep.com') && !url.hostname.includes('auth.ep.com'), {
                timeout: 30000,
              })
              .catch(() => undefined);
            await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined);
          }
        }
        console.log(`CURRENT_URL:${page.url()}`);
        const postLoginText = await page.locator('body').innerText({ timeout: 5000 }).catch(() => '');
        if (/invalid credentials|invalid username|invalid password|try again|sign in failed/i.test(postLoginText)) {
          console.log('[AUTH] ✗ Invalid credentials returned by the identity provider');
          console.log('CURRENT_ACTION:Authentication failed — invalid credentials');
        } else {
          console.log(`CURRENT_ACTION:Login attempted — now at ${page.url()}`);
        }
      } else {
        console.log('[AUTH] Login form not found on this page — proceeding without authentication');
      }
    } catch (loginError) {
      console.log(`[AUTH] Login attempt failed: ${loginError instanceof Error ? loginError.message : String(loginError)}`);
      // Don't abort — let the agent try to explore anyway
    }
  } else {
    console.log('[AUTH] No credentials configured — exploring without login. Set credentials in Settings to enable authenticated testing.');
  }

  // ── Wait for page to stabilise before starting orchestrated exploration ─────
  // After login (or after the initial page load), React SPAs do further navigations
  // and re-renders.  Give the page time to settle so the first observation captures
  // real DOM content rather than an empty skeleton.
  console.log('CURRENT_ACTION:Waiting for page to stabilise…');
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => undefined);
  // Extra wait so client-side routing finishes
  await page.waitForTimeout(2000);
  console.log(`CURRENT_URL:${page.url()}`);
  console.log(`CURRENT_ACTION:Starting exploration at ${page.url()}`);

  const requestedSections = requestedNavigationSections(`${runConfig.goal || ''}\n${runConfig.goalDescription || ''}`);
  const sectionSweepResults = await runRequestedNavigationSweep(page, runConfig, requestedSections);
  if (sectionSweepResults.length) {
    const covered = sectionSweepResults.map((result) => `${result.section}:${result.status}`).join(', ');
    console.log(`CURRENT_ACTION:Completed requested navigation sweep — ${covered}`);
  }

  // ── Resolve active AI provider from env / runConfig ────────────────────────
  const aiProvider = (runConfig.llmProvider as ReturnType<typeof resolveActiveLlmProvider> | undefined)
    ?? resolveActiveLlmProvider();
  const llmApiKey = runConfig.llmApiKey ?? resolveActiveLlmApiKeyForProvider(aiProvider);
  const llmModel = runConfig.llmModel ?? resolveActiveLlmModel(aiProvider);

  console.log(`[AI] Provider: ${aiProvider} — model: ${llmModel} — hasKey: ${Boolean(llmApiKey || aiProvider === 'ollama')}`);

  // ── Bridge all capability flags to the core ExplorationConfig ─────
  // Core flags that directly map (same name or corrected mapping)
  const accessibilityEnabled = runConfig.accessibilityAuditEnabled ?? defaultExplorationConfig.accessibilityAuditEnabled;
  const networkEnabled       = runConfig.networkIntelligenceEnabled ?? defaultExplorationConfig.networkIntelligenceEnabled;
  const visualEnabled        = runConfig.visualIntelligenceEnabled  ?? defaultExplorationConfig.visualIntelligenceEnabled;
  const testsEnabled         = runConfig.generateTests              ?? defaultExplorationConfig.generateTests;
  const recoveryEnabled      = runConfig.recoveryEnabled            ?? defaultExplorationConfig.recoveryEnabled;
  const learningEnabled      = runConfig.learningEnabled            ?? defaultExplorationConfig.learningEnabled;

  // Name-corrected mappings (dashboard name → core name)
  const keyboardEnabled      = runConfig.keyboardNavigationEnabled  ?? defaultExplorationConfig.keyboardNavigationCheckEnabled;
  const multiViewportEnabled = runConfig.multiViewportEnabled       ?? defaultExplorationConfig.multiViewportVisualMode;

  // Security smoke: controlled via securitySmokeEnabled flag
  const securitySmokeEnabled = runConfig.securitySmokeEnabled ?? true;

  // Screenshot mode: 'every-step' when visual capture is on, else default
  const screenshotMode = visualEnabled ? 'every-step' as const : 'on-failure' as const;

  // Build additional goal context from capability flags not in core types
  const capabilityNotes: string[] = [];
  if (runConfig.storageAuditEnabled)        capabilityNotes.push('Inspect localStorage, sessionStorage, and cookie security flags (HttpOnly, Secure, SameSite).');
  if (runConfig.authStateValidationEnabled) capabilityNotes.push('Validate auth tokens, protected route access, and session expiry behaviour.');
  if (runConfig.performanceMonitoringEnabled) capabilityNotes.push('Capture page load timing (Navigation Timing API) and flag pages taking > 3 seconds.');
  if (runConfig.brokenLinkDetectionEnabled) capabilityNotes.push('Check every <a href> link on visited pages for 4xx/5xx responses.');
  if (runConfig.formValidationEnabled)      capabilityNotes.push('Test all forms with empty, invalid, and boundary values; capture validation messages.');
  if (runConfig.consoleErrorCaptureEnabled) capabilityNotes.push('Capture all console.error, console.warn, and unhandled promise rejections.');
  if (runConfig.apiContractValidationEnabled) capabilityNotes.push('Monitor XHR/fetch responses and flag unexpected shapes, missing fields, or error codes.');

  // Append capability notes to goal description
  const goalText = [
    runConfig.goal || runConfig.goalDescription || 'Explore the Casting Portal with non-destructive actions.',
    ...(capabilityNotes.length > 0 ? ['\n\nAdditional capability instructions:', ...capabilityNotes.map((n, i) => `${i + 1}. ${n}`)] : []),
  ].join('\n');

  const explorationConfig = {
    ...defaultExplorationConfig,
    baseUrl,
    environmentId: (runConfig.environmentId || defaultExplorationConfig.environmentId) as typeof defaultExplorationConfig.environmentId,
    personaId: (runConfig.personaId || defaultExplorationConfig.personaId) as typeof defaultExplorationConfig.personaId,
    maxSteps: runConfig.maxSteps ?? 20,
    maxDurationMinutes: runConfig.maxDurationMinutes ?? 10,
    viewport: runConfig.viewportSize || defaultExplorationConfig.viewport,
    allowedDomains: runConfig.allowedDomains || [new URL(baseUrl).hostname],
    forbiddenActions: runConfig.forbiddenActions || defaultExplorationConfig.forbiddenActions,
    stopConditions: (runConfig.stopConditions || defaultExplorationConfig.stopConditions).filter(
      (condition) => condition !== 'criticalFinding',
    ),

    // LLM / reasoning — use the configured provider (provider-agnostic)
    reasoningEnabled: runConfig.reasoningEnabled ?? (Boolean(llmApiKey) || aiProvider === 'ollama'),
    llmProvider: (llmApiKey || aiProvider === 'ollama') ? aiProvider : 'mock',
    llmApiKey,
    llmModel,

    // Multi-agent
    multiAgentEnabled: runConfig.multiAgentEnabled ?? true,

    // ── All capability flags bridged ────────────────────────────────
    accessibilityAuditEnabled:      accessibilityEnabled,
    networkIntelligenceEnabled:     networkEnabled,
    visualIntelligenceEnabled:      visualEnabled,
    generateTests:                  testsEnabled,
    recoveryEnabled,
    learningEnabled,
    keyboardNavigationCheckEnabled: keyboardEnabled,
    multiViewportVisualMode:        multiViewportEnabled,
    screenshotMode,

    // Security smoke: only run SecuritySmokeAgent if flag is on
    // (stored on config so the coordinator can read it)
    securitySmokeEnabled,

    reportingOptions: {
      ...defaultExplorationConfig.reportingOptions,
      reportDirectory: runConfig.outputDir,
      includeScreenshots: visualEnabled,
    },
    evidenceDirectory: join(runConfig.outputDir, 'evidence'),
  };

  const client = new PlaywrightBrowserClient(page);

  // Filter specialist agents based on capabilities
  const allAgents = createDefaultSpecialistAgents();
  const activeAgents = allAgents.filter((agent) => {
    switch (agent.name) {
      case 'AccessibilityAgent': return accessibilityEnabled;
      case 'NetworkAgent':       return networkEnabled;
      case 'VisualAgent':        return visualEnabled;
      case 'SecuritySmokeAgent': return securitySmokeEnabled;
      case 'TestGeneratorAgent': return testsEnabled;
      default: return true; // ExplorerAgent, ReportAgent always run
    }
  });

  const multiAgentCoordinator = explorationConfig.multiAgentEnabled
    ? new MultiAgentCoordinator({
        config: resolveMultiAgentConfig(explorationConfig),
        agents: activeAgents,
      })
    : undefined;

  const explorationGoal: ExplorationGoal = {
    id: `castingportal-${runConfig.sessionId}`,
    name: runConfig.goalDescription?.slice(0, 60) || 'Casting Portal exploratory run',
    description: goalText,
    baseUrl,
    targetUrl: runConfig.targetUrl || '/',
    priorities: [
      'authentication',
      'navigation',
      'forms',
      ...(accessibilityEnabled ? (['accessibility'] as const) : []),
      ...(networkEnabled       ? (['console-network'] as const) : []),
    ] as import('../../src/types').ExplorationPriority[],
    acceptanceCriteria: [
      'The configured Casting Portal URL loads without a server error.',
      'Primary navigation controls are discoverable.',
      ...requestedSections.map((section) => `${section.label} is visited and checked for errors, broken links, and permission problems.`),
      'No destructive account, payroll, or payment action is attempted.',
    ],
    riskAreas: ['login', 'authentication-provider', 'role-based-navigation'],
    destructiveActionsAllowed: false,
    metadata: {
      product: 'castingportal',
      sessionId: runConfig.sessionId,
    },
  };

  const orchestrator = new ExploratoryOrchestrator({
    goal: explorationGoal,
    config: explorationConfig,
    planner: new RiskBasedPlanner(),
    executor: new PlaywrightMcpExecutor(client),
    validator: new BasicValidator(),
    heuristics: new BasicHeuristicEngine(),
    reporter: new MarkdownReporter(
      runConfig.outputDir,
      new BugReporter(join(runConfig.outputDir, 'bugs')),
    ),
    testGenerator: new VerifiedFlowTestGenerator({
      outputDirectory: join(runConfig.outputDir, 'generated-tests'),
      execute: false,
      cwd: process.cwd(),
    }),
    multiAgentCoordinator,
  });

  const session = await orchestrator.run();
  const sectionSweepIssues = sectionSweepResults.filter((result) => result.status !== 'visited');

  await writeFile(
    join(runConfig.outputDir, 'session-memory.json'),
    JSON.stringify(
      {
        sessionId: runConfig.sessionId,
        status: session.status,
        stopReason: session.memory.stopReason,
        currentUrl: session.currentUrl,
        memoryNotes: session.memory.notes,
        findingsCount: session.findings.length + sectionSweepIssues.length,
        generatedTestsCount: session.generatedTests.length,
        sectionSweep: sectionSweepResults,
        generatedTests: session.generatedTests.map((generatedTest) => ({
          id: generatedTest.id,
          title: generatedTest.title,
          filePath: generatedTest.filePath,
          status: generatedTest.status,
          flowCategory: generatedTest.flowCategory,
          confidence: generatedTest.confidenceScore,
        })),
        activeCapabilities: {
          accessibility: accessibilityEnabled,
          network: networkEnabled,
          visual: visualEnabled,
          security: securitySmokeEnabled,
          tests: testsEnabled,
          recovery: recoveryEnabled,
          learning: learningEnabled,
          keyboard: keyboardEnabled,
          multiViewport: multiViewportEnabled,
        },
      },
      null,
      2,
    ),
  );

  // Report outcome without asserting on step count — the session may have failed or been blocked
  // gracefully; the dashboard reads the status from session-memory.json written above.
  console.log(`[HARNESS] Session complete. status=${session.status} steps=${session.steps.length} findings=${session.findings.length}`);
  if (session.steps.length === 0) {
    console.log(`[HARNESS] Warning: 0 steps completed. stopReason=${session.memory.stopReason || 'none'}`);
  }
  // Only fail the test if the session is still in 'running' state — indicates the harness itself crashed
  expect(session.status).not.toBe('running');
});
