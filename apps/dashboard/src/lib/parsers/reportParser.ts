import type { BugReportConsoleLog, BugReportNetworkEvent, DashboardBugReport, DashboardFinding, DashboardGeneratedTest, DashboardSession, DashboardStep, FindingSeverity } from '../types';

function parseTableRows(markdown: string, sectionTitle: string) {
  const section = markdown.split(`## ${sectionTitle}`)[1]?.split(/^## /m)[0] || '';
  const lines = section.split('\n').filter((line) => line.startsWith('|') && !line.includes('---'));
  if (lines.length <= 1) return [];
  return lines.slice(1).map((line) => line.split('|').map((cell) => cell.trim()).filter(Boolean));
}

function parseSummaryField(markdown: string, label: string) {
  const match = markdown.match(new RegExp(`- ${label}:\\s*(.+)$`, 'm'));
  return match?.[1]?.trim();
}

function normalizeSeverity(value: string): FindingSeverity {
  const lower = value.toLowerCase();
  if (lower.includes('critical')) return 'critical';
  if (lower.includes('high')) return 'high';
  if (lower.includes('low')) return 'low';
  return 'medium';
}

export function parseSessionReport(markdown: string, filePath: string): Partial<DashboardSession> {
  const sessionId = parseSummaryField(markdown, 'Session') || filePath;
  const goalName = parseSummaryField(markdown, 'Goal');
  const status = (parseSummaryField(markdown, 'Status') || 'completed').toLowerCase() as DashboardSession['status'];
  const startedAt = parseSummaryField(markdown, 'Started') || new Date().toISOString();
  const endedAt = parseSummaryField(markdown, 'Ended') || undefined;
  const environment = parseSummaryField(markdown, 'Environment');
  const persona = parseSummaryField(markdown, 'Persona');

  const findingRows = parseTableRows(markdown, 'Findings Summary');
  const findings: DashboardFinding[] = findingRows
    .filter((row) => row[3] && row[3] !== 'No findings recorded')
    .map((row, index) => ({
      id: `${sessionId}-finding-${index}`,
      sessionId,
      severity: normalizeSeverity(row[0] || 'medium'),
      category: row[1] || 'functional',
      type: row[2] || 'unknown',
      title: row[3] || 'Untitled finding',
      url: row[4] || undefined,
      status: 'new' as const,
      environment,
      persona,
      bugReportPath: row[5]?.includes('bug report') ? row[5].match(/\(([^)]+)\)/)?.[1] : undefined,
    }));

  const testRows = parseTableRows(markdown, 'Generated Tests');
  const generatedTests: DashboardGeneratedTest[] = testRows
    .filter((row) => row[0] && !row[0].includes('No generated'))
    .map((row, index) => ({
      id: `${sessionId}-test-${index}`,
      sessionId,
      title: row[0] || 'Generated test',
      flowCategory: row[1] || 'successful-flow',
      status: (row[2]?.toLowerCase().includes('fail') ? 'failed' : row[2]?.toLowerCase().includes('pass') ? 'passed' : 'draft') as DashboardGeneratedTest['status'],
      confidence: (row[3]?.toLowerCase() as DashboardGeneratedTest['confidence']) || 'medium',
      filePath: row[4] || '',
    }));

  const executedLines = markdown
    .split('## Executed Steps')[1]
    ?.split('## Step Observations')[0]
    ?.split('\n')
    .filter((line) => /^\d+\./.test(line.trim())) || [];

  const steps: DashboardStep[] = executedLines.map((line, index) => {
    const match = line.match(/^\d+\.\s+(\w+)\s+-\s+(.+?)\s+-\s+(\w+)/);
    return {
      id: `step-${index + 1}`,
      index,
      actionKind: match?.[1] || 'unknown',
      rationale: match?.[2] || line,
      status: match?.[3] || 'unknown',
    };
  });

  const exploredMatch = markdown.match(/- Explored areas:\s*(.+)$/m);
  const unexploredMatch = markdown.match(/- Unexplored areas:\s*(.+)$/m);
  const pagesVisitedMatch = markdown.match(/- Pages visited:\s*(\d+)/);
  const explorationMatch = markdown.match(/Interactive elements explored:\s*(\d+)\s*\/\s*(\d+)\s*\((\d+)%\)/);

  return {
    id: sessionId,
    goalId: goalName || sessionId,
    goalName,
    status,
    startedAt,
    endedAt,
    environment,
    persona,
    findingsCount: findings.length,
    generatedTestsCount: generatedTests.length,
    reportPath: filePath,
    findings,
    generatedTests,
    steps,
    coverage: {
      pagesVisited: Number(pagesVisitedMatch?.[1] || 0),
      uniquePagesVisited: Number(pagesVisitedMatch?.[1] || 0),
      interactiveElementsExplored: Number(explorationMatch?.[1] || 0),
      interactiveElementsSeen: Number(explorationMatch?.[2] || 0),
      explorationPercentage: Number(explorationMatch?.[3] || 0),
      formsTested: 0,
      formsEncountered: 0,
      exploredAreas: exploredMatch?.[1]?.split(',').map((item) => item.trim()).filter((item) => item && item !== 'none') || [],
      unexploredAreas: unexploredMatch?.[1]?.split(',').map((item) => item.trim()).filter((item) => item && item !== 'none') || [],
      visitedUrls: [],
      byBrowser: {},
      byPersona: persona ? { [persona]: 1 } : {},
      byViewport: {},
    },
  };
}

/** Extract a markdown section body (text between two ## headings) */
function extractSection(markdown: string, heading: string): string {
  const parts = markdown.split(new RegExp(`^## ${heading}`, 'm'));
  if (parts.length < 2) return '';
  return parts[1].split(/^## /m)[0].trim();
}

/** Parse a two-column | Key | Value | markdown table into a plain object */
function parseTable(section: string): Record<string, string> {
  const result: Record<string, string> = {};
  const lines = section.split('\n').filter((l) => l.startsWith('|') && !l.includes('---'));
  for (const line of lines) {
    const cells = line.split('|').map((c) => c.trim()).filter(Boolean);
    if (cells.length >= 2) {
      // Strip bold markers from values
      result[cells[0]] = cells.slice(1).join('|').replace(/\*\*/g, '').trim();
    }
  }
  return result;
}

export function parseBugReportMarkdown(markdown: string, filePath: string): DashboardBugReport {
  const title = markdown.match(/^# (.+)$/m)?.[1] || 'Bug report';

  // Overview table
  const overviewSection = extractSection(markdown, 'Overview');
  const overview = parseTable(overviewSection);
  const severity = normalizeSeverity(overview['Severity'] || markdown.match(/\| Severity \| (.+) \|/)?.[1] || 'medium');
  const category = overview['Category'] || markdown.match(/\| Category \| (.+) \|/)?.[1] || 'functional';
  const url = overview['URL']?.replace(/Unknown/, '') || markdown.match(/\| URL \| (.+) \|/)?.[1] || undefined;
  const sessionId = overview['Session ID']?.replace(/Unknown/, '') || undefined;
  const stepIndexRaw = overview['Step']?.replace('#', '');
  const stepIndex = stepIndexRaw && !isNaN(Number(stepIndexRaw)) ? Number(stepIndexRaw) - 1 : undefined;
  const reproducibilityConfidence = overview['Reproducibility'] || undefined;

  // Environment table
  const envSection = extractSection(markdown, 'Environment & Browser');
  const env = parseTable(envSection);
  const environment = env['Environment'] || markdown.match(/\| Environment \| (.+) \|/)?.[1] || undefined;
  const browser = env['Browser'] || undefined;
  const viewport = env['Viewport'] || undefined;
  const persona = env['Persona'] || undefined;

  // Timestamps table
  const tsSection = extractSection(markdown, 'Timestamps');
  const ts = parseTable(tsSection);
  const sessionStartedAt = ts['Session started']?.replace(/Unknown/, '') || undefined;
  const discoveredAt = ts['Issue discovered']?.replace(/Unknown/, '') || undefined;

  // Text sections
  const summary =
    extractSection(markdown, 'Summary') ||
    extractSection(markdown, 'Description') ||
    '';

  const reproductionSteps =
    extractSection(markdown, 'Steps To Reproduce')
      .split('\n')
      .filter((l) => /^\d+\./.test(l.trim()))
      .map((l) => l.replace(/^\d+\.\s*/, '').trim()) || [];

  const expectedResult = extractSection(markdown, 'Expected Result') || undefined;
  const actualResult = extractSection(markdown, 'Actual Result') || undefined;
  const suspectedRootCause = extractSection(markdown, 'Suspected Cause') || undefined;

  // Video recording
  const videoSection = extractSection(markdown, 'Video Recording');
  const videoMatch = videoSection.match(/\[Watch recording\]\(([^)]+)\)/);
  const videoPath = videoMatch?.[1] || undefined;

  // Screenshots — parse markdown image links
  const screenshotSection = extractSection(markdown, 'Screenshots');
  const screenshots: string[] = [];
  const screenshotRegex = /!\[[^\]]*\]\(([^)]+)\)/g;
  let screenshotMatch: RegExpExecArray | null;
  while ((screenshotMatch = screenshotRegex.exec(screenshotSection)) !== null) {
    if (screenshotMatch[1] && !screenshots.includes(screenshotMatch[1])) {
      screenshots.push(screenshotMatch[1]);
    }
  }
  // Also capture plain link references if no embedded images
  if (!screenshots.length) {
    const linkRegex = /\[([^\]]+)\]\(([^)]+\.(?:png|jpg|jpeg|webp))\)/gi;
    let linkMatch: RegExpExecArray | null;
    while ((linkMatch = linkRegex.exec(screenshotSection)) !== null) {
      if (linkMatch[2] && !screenshots.includes(linkMatch[2])) screenshots.push(linkMatch[2]);
    }
  }

  // Console logs
  const consoleSection = extractSection(markdown, 'Console Logs');
  const consoleLogs: BugReportConsoleLog[] = [];
  const consoleLineRegex = /^- `(ERROR|WARN|INFO|LOG)` (.+?)(?:\s{2,}\*at ([^*]+)\*)?(?:\s{2,}\*([^*]+)\*)?$/gm;
  let consoleMatch: RegExpExecArray | null;
  while ((consoleMatch = consoleLineRegex.exec(consoleSection)) !== null) {
    consoleLogs.push({
      level: consoleMatch[1].toLowerCase() as BugReportConsoleLog['level'],
      text: consoleMatch[2].trim(),
      location: consoleMatch[3]?.trim(),
      timestamp: consoleMatch[4]?.trim(),
    });
  }

  // Failed network requests
  const failedSection = extractSection(markdown, 'Failed Network Requests');
  const failedRequests: BugReportNetworkEvent[] = [];
  const requestLineRegex = /^- `(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS|CONNECT|TRACE)` (.+?) → \*\*?(\d+)\*\*?(.*)$/gm;
  let reqMatch: RegExpExecArray | null;
  while ((reqMatch = requestLineRegex.exec(failedSection)) !== null) {
    const timingMatch = reqMatch[4]?.match(/(\d+)ms/);
    failedRequests.push({
      method: reqMatch[1],
      url: reqMatch[2].trim(),
      status: parseInt(reqMatch[3], 10),
      responseTimeMs: timingMatch ? parseInt(timingMatch[1], 10) : undefined,
    });
  }

  // All network events (from the table section)
  const allNetworkSection = extractSection(markdown, 'All Network Activity (Step Context)');
  const allNetworkEvents: BugReportNetworkEvent[] = [];
  const tableRowRegex = /^\| (GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS) \| (.+?) \| (.+?) \|$/gm;
  let tableMatch: RegExpExecArray | null;
  while ((tableMatch = tableRowRegex.exec(allNetworkSection)) !== null) {
    const statusStr = tableMatch[3].trim();
    const statusNum = parseInt(statusStr, 10);
    const timingMatch = statusStr.match(/\((\d+)ms\)/);
    allNetworkEvents.push({
      method: tableMatch[1],
      url: tableMatch[2].trim(),
      status: isNaN(statusNum) ? undefined : statusNum,
      responseTimeMs: timingMatch ? parseInt(timingMatch[1], 10) : undefined,
    });
  }

  // Generated test refs
  const testsSection = extractSection(markdown, 'Generated Playwright Tests');
  const generatedTestRefs = testsSection
    .split('\n')
    .filter((l) => l.startsWith('- ') && !l.includes('None recorded'))
    .map((l) => l.replace(/^- /, '').trim());

  // AI investigation
  const aiSection = extractSection(markdown, 'AI Investigation Notes');
  const ai = parseTable(aiSection);
  const aiProbableCause = ai['Probable cause'] || undefined;
  const aiImpactedFunctionality = ai['Impacted functionality'] || undefined;
  const aiSuspectedOwnership = ai['Suspected ownership'] || undefined;

  // Category-specific
  const accessibilitySection = extractSection(markdown, 'Accessibility Details');
  const accessibilityDetails = parseTable(accessibilitySection);
  const wcagReference = accessibilityDetails['WCAG reference'] || undefined;
  const affectedSelector = accessibilityDetails['Affected selector'] || undefined;
  const recommendationFromAccessibility = extractSection(markdown, 'Recommendation') || undefined;

  return {
    id: filePath,
    title,
    severity,
    category,
    environment,
    browser,
    viewport,
    persona,
    url: url || undefined,
    sessionId: sessionId || undefined,
    stepIndex,
    reproducibilityConfidence,
    sessionStartedAt: sessionStartedAt || undefined,
    discoveredAt: discoveredAt || undefined,
    summary,
    reproductionSteps,
    expectedResult: expectedResult || undefined,
    actualResult: actualResult || undefined,
    suspectedRootCause: suspectedRootCause || undefined,
    videoPath: videoPath || undefined,
    screenshots,
    consoleLogs,
    failedRequests,
    allNetworkEvents,
    generatedTestRefs,
    wcagReference,
    affectedSelector,
    recommendation: recommendationFromAccessibility,
    aiProbableCause,
    aiImpactedFunctionality,
    aiSuspectedOwnership,
    markdown,
    filePath,
  };
}

export function filterFindings<T extends {
  id: string;
  title: string;
  severity: string;
  category: string;
  type?: string;
  environment?: string;
  persona?: string;
  status?: string;
  sessionId?: string;
  bugReportPath?: string;
}>(
  findings: T[],
  filters: {
    severity?: string;
    category?: string;
    environment?: string;
    persona?: string;
    search?: string;
    status?: string;
    sessionId?: string;
    type?: string;
    source?: string;
  },
) {
  return findings.filter((finding) => {
    if (filters.severity && filters.severity !== 'all' && finding.severity !== filters.severity) return false;
    if (filters.category && filters.category !== 'all' && finding.category.toLowerCase() !== filters.category.toLowerCase()) return false;
    if (filters.environment && filters.environment !== 'all' && finding.environment !== filters.environment) return false;
    if (filters.persona && filters.persona !== 'all' && finding.persona !== filters.persona) return false;
    if (filters.status && filters.status !== 'all' && finding.status !== filters.status) return false;
    if (filters.sessionId && filters.sessionId !== 'all' && finding.sessionId !== filters.sessionId) return false;
    if (filters.type && filters.type !== 'all' && (finding.type || '').toLowerCase() !== filters.type.toLowerCase()) return false;
    if (filters.source === 'ai' && !finding.bugReportPath) return false;
    if (filters.source === 'manual' && !!finding.bugReportPath) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !finding.title.toLowerCase().includes(q) &&
        !finding.category.toLowerCase().includes(q) &&
        !(finding.type || '').toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });
}
