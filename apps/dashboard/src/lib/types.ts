export type FindingSeverity = 'critical' | 'high' | 'medium' | 'low';
export type FindingStatus = 'new' | 'known' | 'needs-triage' | 'dismissed' | 'confirmed' | 'false-positive' | 'needs-review' | 'ignored';

export interface DashboardFinding {
  id: string;
  sessionId: string;
  title: string;
  severity: FindingSeverity;
  category: string;
  type: string;
  url?: string;
  description?: string;
  status: FindingStatus;
  environment?: string;
  persona?: string;
  bugReportPath?: string;
  reproductionSteps?: string[];
  isDuplicate?: boolean;
  duplicateOfId?: string;
  duplicateOfTitle?: string;
  duplicateOfSessionId?: string;
  duplicateGroupId?: string;
  duplicateCount?: number;
}

export interface DashboardSession {
  id: string;
  goalId: string;
  goalName?: string;
  status: 'created' | 'running' | 'completed' | 'stopped' | 'failed';
  startedAt: string;
  endedAt?: string;
  environment?: string;
  persona?: string;
  browser?: string;
  viewport?: string;
  baseUrl?: string;
  currentUrl?: string;
  currentAction?: string;
  findingsCount: number;
  generatedTestsCount: number;
  reportPath?: string;
  coverage?: DashboardCoverage;
  steps?: DashboardStep[];
  findings?: DashboardFinding[];
  generatedTests?: DashboardGeneratedTest[];
  memoryNotes?: string[];
  stopReason?: string;
  memoryUpdateSummary?: {
    memoryUpdates: string[];
    regressionCandidates: string[];
    newlyDiscoveredIssues: string[];
    improvementsSinceLastRun: string[];
  };
  /** Full run config stored alongside the session (populated from run-config.json) */
  config?: ExplorationStartConfig;
  /** Absolute path to the session output directory */
  outputDir?: string;
  /** Live session logs (available while running; persisted to disk after completion) */
  logs?: string[];
}

export interface DashboardStep {
  id: string;
  index: number;
  actionKind: string;
  rationale: string;
  status: string;
  summary?: string;
  screenshotBefore?: string;
  screenshotAfter?: string;
  reasoningSummary?: string;
}

export interface DashboardGeneratedTest {
  id: string;
  sessionId: string;
  title: string;
  filePath: string;
  confidence: 'low' | 'medium' | 'high';
  status: 'draft' | 'passed' | 'failed' | 'blocked' | 'not-run';
  flowCategory: string;
}

export interface BugReportConsoleLog {
  level: 'error' | 'warn' | 'info' | 'log';
  text: string;
  location?: string;
  timestamp?: string;
}

export interface BugReportNetworkEvent {
  method: string;
  url: string;
  status?: number;
  failureText?: string;
  responseTimeMs?: number;
}

export interface DashboardBugReport {
  id: string;
  sessionId?: string;
  title: string;
  severity: FindingSeverity;
  category: string;
  environment?: string;
  browser?: string;
  viewport?: string;
  persona?: string;
  url?: string;
  summary: string;
  reproductionSteps: string[];
  expectedResult?: string;
  actualResult?: string;
  suspectedRootCause?: string;
  reproducibilityConfidence?: string;
  /** ISO timestamp when the bug was discovered */
  discoveredAt?: string;
  /** ISO timestamp when the session started */
  sessionStartedAt?: string;
  /** Step number within the session */
  stepIndex?: number;
  /** Path to session video recording */
  videoPath?: string;
  /** Relative or absolute paths to screenshots */
  screenshots: string[];
  /** Console messages captured at the step */
  consoleLogs: BugReportConsoleLog[];
  /** Failed network requests at the step */
  failedRequests: BugReportNetworkEvent[];
  /** All network activity at the step */
  allNetworkEvents: BugReportNetworkEvent[];
  /** Generated Playwright test file refs */
  generatedTestRefs: string[];
  /** Category-specific detail fields */
  wcagReference?: string;
  affectedSelector?: string;
  recommendation?: string;
  aiProbableCause?: string;
  aiImpactedFunctionality?: string;
  aiSuspectedOwnership?: string;
  markdown: string;
  filePath: string;
}

export interface DashboardCoverage {
  pagesVisited: number;
  uniquePagesVisited: number;
  interactiveElementsExplored: number;
  interactiveElementsSeen: number;
  explorationPercentage: number;
  formsTested: number;
  formsEncountered: number;
  exploredAreas: string[];
  unexploredAreas: string[];
  visitedUrls: string[];
  byBrowser: Record<string, number>;
  byPersona: Record<string, number>;
  byViewport: Record<string, number>;
}

export interface DashboardWorker {
  workerId: string;
  sessionId: string;
  status: string;
  persona?: string;
  browser?: string;
  viewport?: string;
  currentUrl?: string;
  currentAction?: string;
  elapsedMs: number;
  findingsCount: number;
  screenshotPath?: string;
  logs: string[];
}

export interface OverviewStats {
  totalSessions: number;
  totalFindings: number;
  findingsBySeverity: Record<FindingSeverity, number>;
  generatedTestsPassed: number;
  generatedTestsFailed: number;
  coverageByBrowser: Array<{ name: string; value: number }>;
  coverageByPersona: Array<{ name: string; value: number }>;
  recentHighRiskAreas: Array<{ area: string; score: number; sessions: number }>;
  activeSessions: number;
}

export interface TestCredentials {
  email: string;
  password: string;
}

export interface ExplorationStartConfig {
  goalDescription?: string;
  baseUrl: string;
  environmentId: string;
  personaId: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  viewport: 'mobile' | 'tablet' | 'desktop';
  /** Login credentials for authenticated flows */
  credentials?: TestCredentials;
  maxSteps: number;
  maxDurationMinutes: number;
  forbiddenActions: string[];

  // ── Core capabilities ──────────────────────────────
  /** Capture a screenshot after every navigation step for session replay */
  visualIntelligenceEnabled: boolean;
  /** Monitor XHR/fetch; flag 4xx/5xx and slow responses */
  networkIntelligenceEnabled: boolean;
  /** Run WCAG 2.1 checks on every page */
  accessibilityAuditEnabled: boolean;
  /** Generate a Playwright test file for every critical flow */
  generateTests: boolean;

  // ── Security ───────────────────────────────────────
  /** Check for XSS vectors, open redirects, exposed tokens, IDOR patterns */
  securitySmokeEnabled?: boolean;
  /** Inspect localStorage, sessionStorage, and cookie security flags */
  storageAuditEnabled?: boolean;
  /** Validate auth tokens, protected route access, and session expiry */
  authStateValidationEnabled?: boolean;

  // ── Performance ────────────────────────────────────
  /** Record Navigation Timing, LCP, CLS, and flag pages > 3 s */
  performanceMonitoringEnabled?: boolean;
  /** Check every <a href> on visited pages for 404s and broken links */
  brokenLinkDetectionEnabled?: boolean;

  // ── Coverage ───────────────────────────────────────
  /** Systematically submit forms with empty, invalid, and boundary values */
  formValidationEnabled?: boolean;
  /** Re-run the exploration at mobile → tablet → desktop and compare */
  multiViewportEnabled?: boolean;
  /** Capture and report all console.error / console.warn / unhandled rejections */
  consoleErrorCaptureEnabled?: boolean;
  /** Tab through all interactive elements; verify focus indicators */
  keyboardNavigationEnabled?: boolean;

  // ── Advanced ───────────────────────────────────────
  /** Validate API response schemas and flag unexpected shapes */
  apiContractValidationEnabled?: boolean;
  /** Persist learned routes and patterns across sessions */
  learningEnabled?: boolean;
  /** Self-heal failing selectors and retry with looser strategies */
  recoveryEnabled?: boolean;

  // ── Network / domain scoping ────────────────────────
  /** Domains the agent is allowed to navigate to (includes OAuth providers) */
  allowedDomains?: string[];
}

export interface DashboardSettings {
  reportsDirectory: string;
  evidenceDirectory: string;
  defaultBaseUrl: string;
  defaultEnvironment: string;
  defaultPersona: string;
}

// ─── User Story ───────────────────────────────────────────────────────────────

export interface AcceptanceCriterion {
  id: string;
  text: string;
}

export interface UserStory {
  title: string;
  asA: string;
  iWant: string;
  soThat: string;
  acceptanceCriteria: AcceptanceCriterion[];
}

// ─── Pipeline ─────────────────────────────────────────────────────────────────

export type PipelineStepStatus = 'pending' | 'running' | 'done' | 'failed' | 'skipped';

export interface PipelineStepRecord {
  name: string;
  label: string;
  status: PipelineStepStatus;
  startedAt?: string;
  endedAt?: string;
  summary?: string;
  artifactPath?: string;
  logs: string[];
}

export type PipelineStatus = 'pending' | 'running' | 'done' | 'failed';

export interface PipelineRun {
  id: string;
  story: UserStory;
  baseUrl: string;
  environmentId: string;
  personaId: string;
  status: PipelineStatus;
  createdAt: string;
  endedAt?: string;
  sessionId?: string;
  specFiles: string[];
  /** Raw TypeScript content of the generated spec (for in-browser preview) */
  specContent?: string;
  healedCount: number;
  steps: PipelineStepRecord[];
  /** Stored so individual steps can be retried without re-entering config */
  explorationConfig?: ExplorationStartConfig;
}
