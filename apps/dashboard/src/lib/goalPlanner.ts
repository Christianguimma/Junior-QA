/**
 * Parses a natural-language goalDescription into a structured exploration plan
 * that is injected into the agent runner as a rich directive.
 *
 * Each enabled capability appends specific instructions and acceptance criteria.
 */

import type { ExplorationStartConfig } from './types';

export interface GoalPlan {
  primaryObjective: string;
  explorationTasks: string[];
  focusAreas: string[];
  avoidAreas: string[];
  acceptanceCriteria: string[];
  activeCapabilities: string[];
  /** Full prompt directive injected as the `goal` field in EXPLORATION_RUN_CONFIG */
  promptDirective: string;
}

const KNOWN_AREAS = [
  'login', 'logout', 'register', 'diary', 'payment', 'schedule', 'contract',
  'inbox', 'profile', 'settings', 'dashboard', 'search', 'booking', 'notification',
  'job', 'message', 'report', 'invoice', 'availability', 'nav', 'navigation',
  'header', 'footer', 'modal', 'form', 'upload', 'download',
];

// ─── Capability definitions ─────────────────────────────────────────────────
// Each entry: [configKey, label, instructions[], criteria[]]
type CapabilityKey = keyof Pick<ExplorationStartConfig,
  | 'accessibilityAuditEnabled'
  | 'visualIntelligenceEnabled'
  | 'networkIntelligenceEnabled'
  | 'generateTests'
  | 'securitySmokeEnabled'
  | 'storageAuditEnabled'
  | 'authStateValidationEnabled'
  | 'performanceMonitoringEnabled'
  | 'brokenLinkDetectionEnabled'
  | 'formValidationEnabled'
  | 'multiViewportEnabled'
  | 'consoleErrorCaptureEnabled'
  | 'keyboardNavigationEnabled'
  | 'apiContractValidationEnabled'
  | 'learningEnabled'
  | 'recoveryEnabled'
>;

interface CapabilityDef {
  label: string;
  instructions: string[];
  criteria: string[];
}

const CAPABILITY_MAP: Record<CapabilityKey, CapabilityDef> = {
  accessibilityAuditEnabled: {
    label: 'Accessibility audit (WCAG 2.1)',
    instructions: [
      'On every page visited, check for WCAG 2.1 AA violations',
      'Flag: missing alt text, insufficient colour contrast, unlabelled form inputs, missing ARIA roles',
      'Test keyboard-only navigation: all interactive elements must be reachable via Tab',
      'Report each violation as a finding with severity: Critical (A failures), High (AA), Medium (AAA)',
    ],
    criteria: [
      'All images have descriptive alt text',
      'Form inputs have visible, associated labels',
      'No colour contrast failures (4.5:1 minimum for text)',
    ],
  },
  visualIntelligenceEnabled: {
    label: 'Visual capture & screenshot replay',
    instructions: [
      'Capture a full-page screenshot after every navigation or significant interaction',
      'Name each screenshot step-NN.png and save to snapshotsDir',
      'Flag visible layout issues: overlapping elements, truncated text, broken images',
    ],
    criteria: [
      'Screenshot captured at every step for session replay',
      'No broken or missing images reported',
    ],
  },
  networkIntelligenceEnabled: {
    label: 'Network & API monitoring',
    instructions: [
      'Intercept all XHR and fetch requests during exploration',
      'Flag any response with status 4xx or 5xx as a finding',
      'Flag any API call that takes longer than 2000ms as a performance finding',
      'Report CORS errors and blocked requests',
      'Check for API calls leaking sensitive data in request parameters',
    ],
    criteria: [
      'No unexpected 4xx/5xx API responses',
      'All API calls complete within 2 seconds',
      'No CORS errors',
    ],
  },
  generateTests: {
    label: 'Playwright test generation',
    instructions: [
      'For every critical user flow covered, generate a self-contained Playwright test',
      'Each test must include: navigate → assert → screenshot → cleanup',
      'Tests must be runnable without manual intervention',
      'Output test files to the session outputDir',
    ],
    criteria: [
      'At least one generated test per major flow',
      'Generated tests are syntactically valid TypeScript',
    ],
  },
  securitySmokeEnabled: {
    label: 'Security smoke testing',
    instructions: [
      'Check for reflected XSS: inject <script>alert(1)</script> into URL parameters and search fields — do NOT submit destructive payloads',
      'Check for open redirects: test ?redirect= and ?next= parameters with external URLs',
      'Check for exposed sensitive data: scan page source for API keys, tokens, passwords in plain text',
      'Check for IDOR patterns: increment/decrement IDs in URLs and observe response differences',
      'Check Content-Security-Policy headers are present and restrictive',
      'Flag any page serving mixed HTTP/HTTPS content',
      'Check that error pages do not expose stack traces or system paths',
    ],
    criteria: [
      'No reflected XSS vulnerabilities found',
      'No open redirect vectors',
      'No API keys or tokens exposed in page source',
      'CSP headers present on all pages',
    ],
  },
  storageAuditEnabled: {
    label: 'Storage & cookies audit',
    instructions: [
      'Inspect localStorage and sessionStorage for sensitive data (tokens, passwords, PII)',
      'List all cookies set and check security flags: HttpOnly, Secure, SameSite',
      'Flag any session token stored in localStorage (should be HttpOnly cookie)',
      'Check that tokens are cleared on logout',
      'Report storage quota usage',
    ],
    criteria: [
      'No auth tokens stored in localStorage',
      'All session cookies have HttpOnly and Secure flags',
      'Storage cleared on logout',
    ],
  },
  authStateValidationEnabled: {
    label: 'Auth state & session validation',
    instructions: [
      'Verify authenticated routes redirect to login when accessed without a valid session',
      'Test that the session persists correctly across page reloads',
      'Attempt to access admin/restricted routes as an unprivileged persona',
      'Check that the auth token is refreshed before expiry without user interruption',
      'Verify that logging out invalidates the session server-side (token cannot be reused)',
    ],
    criteria: [
      'All protected routes enforce authentication',
      'Session persists across reloads',
      'Unprivileged users cannot access restricted routes',
      'Logout properly invalidates the session',
    ],
  },
  performanceMonitoringEnabled: {
    label: 'Performance monitoring',
    instructions: [
      'Record Navigation Timing for every page load: TTFB, DOMContentLoaded, Load',
      'Measure Largest Contentful Paint (LCP) — flag if > 2.5 s',
      'Measure Cumulative Layout Shift (CLS) — flag if > 0.1',
      'Track all API response times — flag any call > 1 s as medium severity, > 3 s as high',
      'Report total page weight (JS/CSS/image sizes)',
      'Flag pages with more than 20 render-blocking resources',
    ],
    criteria: [
      'All pages load within 3 seconds (TTFB < 600ms)',
      'LCP < 2.5 s on all pages',
      'CLS < 0.1 on all pages',
      'No API call exceeds 3 seconds',
    ],
  },
  brokenLinkDetectionEnabled: {
    label: 'Broken link detection',
    instructions: [
      'On every visited page, collect all <a href="..."> links',
      'Follow each internal link and verify it returns a 200 status',
      'Flag any link returning 404, 403, or 5xx as a finding',
      'Check that mailto: and tel: links are correctly formatted',
      'Report external links that redirect unexpectedly',
      'Do not follow links that match the forbiddenActions list',
    ],
    criteria: [
      'No internal 404 links',
      'No 500 error links',
      'All mailto/tel links correctly formatted',
    ],
  },
  formValidationEnabled: {
    label: 'Form validation audit',
    instructions: [
      'Locate every form on visited pages',
      'Test empty submission: submit with all fields blank and verify appropriate error messages appear',
      'Test type validation: enter invalid email formats, negative numbers, text in number fields',
      'Test boundary values: enter strings at max-length + 1 character',
      'Test special characters: enter <, >, &, ", \' in text fields',
      'Verify required field indicators (asterisk or "required") are present',
      'Check that error messages are clear, specific, and associated with the relevant field',
      'Report forms that accept invalid data as Critical findings',
    ],
    criteria: [
      'All forms show errors on empty submission',
      'Email fields reject invalid formats',
      'Required fields are clearly labelled',
      'No form accepts script injection without sanitisation',
    ],
  },
  multiViewportEnabled: {
    label: 'Multi-viewport coverage',
    instructions: [
      'Re-run the exploration at three viewport sizes: mobile (390×844), tablet (768×1024), desktop (1440×900)',
      'Compare layouts: flag elements that overflow, overlap, or become inaccessible at smaller sizes',
      'Check that navigation menus collapse correctly on mobile',
      'Verify touch targets are at least 44×44px on mobile',
      'Report text that becomes unreadable at any viewport',
    ],
    criteria: [
      'No layout overflow at any viewport',
      'Navigation accessible on mobile',
      'All touch targets ≥ 44px',
    ],
  },
  consoleErrorCaptureEnabled: {
    label: 'Console error & exception capture',
    instructions: [
      'Attach a console listener at the start of the session',
      'Capture every console.error() and console.warn() message',
      'Capture unhandled promise rejections and uncaught exceptions',
      'Report each unique error as a finding with the page URL where it occurred',
      'Flag "Failed to load resource" errors as network findings',
      'Do not report known/expected framework warnings (React DevTools, etc.)',
    ],
    criteria: [
      'Zero unhandled exceptions in the console',
      'No console.error output on any page',
      'No failed resource loads',
    ],
  },
  keyboardNavigationEnabled: {
    label: 'Keyboard navigation testing',
    instructions: [
      'Tab through all interactive elements on each page in order',
      'Verify every focusable element has a visible focus indicator (outline/ring)',
      'Test that modal dialogs trap focus correctly (cannot Tab out)',
      'Verify the Escape key closes modals and dismisses dropdowns',
      'Check that skip-to-content links are present and functional',
      'Test that form submission works without a mouse (Enter key)',
      'Report any element that is interactive but not keyboard-reachable as Critical',
    ],
    criteria: [
      'All interactive elements reachable via Tab',
      'Visible focus indicator on all focusable elements',
      'Modals trap focus correctly',
      'Skip links present and functional',
    ],
  },
  apiContractValidationEnabled: {
    label: 'API contract validation',
    instructions: [
      'Monitor all API calls and capture request/response payloads',
      'Flag any response missing expected fields (e.g. id, status, data)',
      'Flag responses where field types differ from expected (string instead of number)',
      'Flag any API returning HTML instead of JSON',
      'Check that pagination parameters (page, limit) are respected',
      'Report APIs that return 200 for error conditions as Medium findings',
    ],
    criteria: [
      'All API responses match expected schema',
      'No API returns HTML on error',
      'Pagination parameters are respected',
    ],
  },
  learningEnabled: {
    label: 'Long-term memory & learning',
    instructions: [
      'Load the site knowledge base before starting exploration',
      'Skip routes already confirmed as bug-free in previous sessions',
      'Prioritise routes not yet covered in the knowledge base',
      'Update the knowledge base with new findings and patterns',
    ],
    criteria: [
      'Knowledge base updated at session end',
    ],
  },
  recoveryEnabled: {
    label: 'Self-healing & autonomous recovery',
    instructions: [
      'When a selector fails to match, try progressively looser strategies: text= → aria-label= → role= → partial class',
      'Log every healed selector as a [SELF-HEAL] event',
      'If a page navigation fails, retry once after a 2-second pause',
      'If an unexpected dialog or alert appears, dismiss it and continue',
    ],
    criteria: [
      'All selector failures are retried with fallback strategies',
    ],
  },
};

// ─── Main planner function ──────────────────────────────────────────────────

export function buildGoalPlan(
  goalDescription: string,
  config: ExplorationStartConfig,
): GoalPlan {
  const sentences = goalDescription
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);
  const explorationTasks = sentences.length > 1 ? sentences : [goalDescription];

  const goalLower = goalDescription.toLowerCase();
  const focusAreas = KNOWN_AREAS.filter((area) => goalLower.includes(area));

  // Collect all active capabilities and their instructions
  const activeCapabilities: string[] = [];
  const capabilityInstructions: string[] = [];
  const capabilityCriteria: string[] = [];

  for (const [key, def] of Object.entries(CAPABILITY_MAP) as [CapabilityKey, CapabilityDef][]) {
    if (config[key]) {
      activeCapabilities.push(def.label);
      capabilityInstructions.push(`### ${def.label}\n${def.instructions.map((i) => `- ${i}`).join('\n')}`);
      capabilityCriteria.push(...def.criteria);
    }
  }

  const acceptanceCriteria: string[] = [
    `Complete the primary objective: "${goalDescription.slice(0, 80)}${goalDescription.length > 80 ? '…' : ''}"`,
    ...focusAreas.map((area) => `Verify the "${area}" area loads without errors`),
    ...capabilityCriteria,
  ];

  const promptDirective = `
# Autonomous Exploration Directive

## Primary Objective
${goalDescription}

## Exploration Tasks (execute in order)
${explorationTasks.map((t, i) => `${i + 1}. ${t}`).join('\n')}

## Target
- URL: ${config.baseUrl}
- Persona: ${config.personaId}
- Cluster: ${config.environmentId}
- Browser: ${config.browser} / ${config.viewport}

## Focus Areas
${focusAreas.length ? focusAreas.map((a) => `- ${a}`).join('\n') : '- General exploration — cover all reachable sections'}

## Forbidden Actions
${config.forbiddenActions.map((a) => `- ${a}`).join('\n') || '- None specified'}

## Active Capabilities (${activeCapabilities.length})
${activeCapabilities.map((c, i) => `${i + 1}. ${c}`).join('\n')}

---

## Capability Instructions

${capabilityInstructions.length ? capabilityInstructions.join('\n\n') : '- Standard exploration only'}

---

## Acceptance Criteria
${acceptanceCriteria.map((c) => `- [ ] ${c}`).join('\n')}

## Step Budget
Maximum ${config.maxSteps} steps total. Allocate steps proportionally across active capabilities.
When all acceptance criteria are met, stop and write the final report.
`.trim();

  return {
    primaryObjective: goalDescription,
    explorationTasks,
    focusAreas,
    avoidAreas: config.forbiddenActions,
    acceptanceCriteria,
    activeCapabilities,
    promptDirective,
  };
}
