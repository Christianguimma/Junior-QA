import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type {
  BugReport,
  ConsoleMessageRecord,
  EvidenceLink,
  ExplorationSession,
  Finding,
  NetworkEventRecord,
} from '../types';
import {
  inferReproducibilityConfidence,
  normalizeFinding,
  titleCaseCategory,
  titleCaseSeverity,
} from './severityScoring';

function sanitizeFilePart(value: string, maxLength = 72) {
  const sanitized = value.toLowerCase().replace(/[^a-z0-9.-]+/g, '-').replace(/^-|-$/g, '') || 'bug';
  return sanitized.slice(0, maxLength).replace(/-$/g, '') || 'bug';
}

function uniqueBy<T>(items: T[], keyFor: (item: T) => string) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = keyFor(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function evidenceFromStep(session: ExplorationSession, finding: Finding): EvidenceLink[] {
  const step = finding.stepId ? session.steps.find((s) => s.id === finding.stepId) : undefined;
  const evidence = [...finding.evidence];

  if (step?.beforeObservation.screenshotPath) {
    evidence.push({ label: 'Before screenshot', path: step.beforeObservation.screenshotPath, kind: 'screenshot' });
  }
  if (step?.afterObservation?.screenshotPath) {
    evidence.push({ label: 'After screenshot', path: step.afterObservation.screenshotPath, kind: 'screenshot' });
  }
  return uniqueBy(evidence, (e) => `${e.kind}:${e.path}:${e.label}`);
}

function allLogsForFinding(session: ExplorationSession, finding: Finding): ConsoleMessageRecord[] {
  const step = finding.stepId ? session.steps.find((s) => s.id === finding.stepId) : undefined;
  const observations = [step?.beforeObservation, step?.afterObservation].filter(Boolean);
  return uniqueBy(
    observations.flatMap((o) => o?.consoleMessages || []),
    (m) => `${m.timestamp}:${m.level}:${m.text}`,
  );
}

function errorLogsForFinding(session: ExplorationSession, finding: Finding): ConsoleMessageRecord[] {
  return allLogsForFinding(session, finding).filter((m) => m.level === 'error' || m.level === 'warning');
}

function failedRequestsForFinding(session: ExplorationSession, finding: Finding): NetworkEventRecord[] {
  const step = finding.stepId ? session.steps.find((s) => s.id === finding.stepId) : undefined;
  const observations = [step?.beforeObservation, step?.afterObservation].filter(Boolean);
  return uniqueBy(
    observations.flatMap((o) => o?.failedNetworkRequests || []),
    (r) => `${r.timestamp}:${r.method}:${r.url}:${r.status || ''}`,
  );
}

function allNetworkEventsForFinding(session: ExplorationSession, finding: Finding): NetworkEventRecord[] {
  const step = finding.stepId ? session.steps.find((s) => s.id === finding.stepId) : undefined;
  const observations = [step?.beforeObservation, step?.afterObservation].filter(Boolean);
  return uniqueBy(
    observations.flatMap((o) => o?.networkEvents || []),
    (r) => `${r.timestamp}:${r.method}:${r.url}:${r.status || ''}`,
  ).slice(0, 20); // Cap at 20 to keep the report readable
}

/** Scan the session output directory for video files */
async function findVideoPath(outputDir?: string): Promise<string | undefined> {
  if (!outputDir) return undefined;
  const candidates = [
    join(outputDir, 'videos'),
    outputDir,
  ];
  for (const dir of candidates) {
    try {
      const entries = await readdir(dir);
      const video = entries.find((e) => e.endsWith('.webm') || e.endsWith('.mp4'));
      if (video) return join(dir, video);
    } catch {
      // directory doesn't exist — continue
    }
  }
  // Playwright writes videos into --output dir subdirectories; scan one level deeper
  try {
    const entries = await readdir(outputDir);
    for (const entry of entries) {
      const sub = join(outputDir, entry);
      try {
        const subEntries = await readdir(sub);
        const video = subEntries.find((e) => e.endsWith('.webm') || e.endsWith('.mp4'));
        if (video) return join(sub, video);
      } catch {
        // not a directory
      }
    }
  } catch {
    // ignore
  }
  return undefined;
}

// ─── Formatting helpers ───────────────────────────────────────────────────────

function markdownList(items: string[]) {
  return items.length ? items.map((i) => `- ${i}`).join('\n') : '- None recorded.';
}

function numberedSteps(steps: string[]) {
  return steps.length
    ? steps.map((s, i) => `${i + 1}. ${s}`).join('\n')
    : '1. Reproduction steps were not captured.';
}

function evidenceList(evidence: EvidenceLink[]) {
  return evidence.length
    ? evidence.map((e) => `- [${e.label}](${e.path}) \`${e.kind}\``).join('\n')
    : '- None captured.';
}

function screenshotList(evidence: EvidenceLink[]) {
  const screenshots = evidence.filter((e) => e.kind === 'screenshot');
  if (!screenshots.length) return '- None captured.';
  return screenshots
    .map((e) => `- [${e.label}](${e.path})\n  ![${e.label}](${e.path})`)
    .join('\n');
}

function consoleLogList(logs: ConsoleMessageRecord[], includeAll = false) {
  const filtered = includeAll ? logs : logs.filter((m) => m.level === 'error' || m.level === 'warning');
  if (!filtered.length) return '- None captured.';
  return filtered
    .map((m) => `- \`${m.level.toUpperCase()}\` ${m.text}${m.location ? `  \n  *at ${m.location}*` : ''}${m.timestamp ? `  \n  *${m.timestamp}*` : ''}`)
    .join('\n');
}

function requestList(requests: NetworkEventRecord[]) {
  if (!requests.length) return '- None captured.';
  return requests
    .map((r) => {
      const status = r.status ? `**${r.status}**` : r.failureText || 'failed';
      const timing = r.responseTimeMs ? ` — ${r.responseTimeMs}ms` : '';
      return `- \`${r.method}\` ${r.url} → ${status}${timing}`;
    })
    .join('\n');
}

function allNetworkList(events: NetworkEventRecord[]) {
  if (!events.length) return '- None captured.';
  return events
    .map((r) => {
      const status = r.status ? `${r.status}` : r.failureText || '?';
      const timing = r.responseTimeMs ? ` (${r.responseTimeMs}ms)` : '';
      return `| ${r.method} | ${r.url} | ${status}${timing} |`;
    })
    .join('\n');
}

// ─── Full report body ─────────────────────────────────────────────────────────

function reportBody(report: BugReport): string {
  const screenshotSection = screenshotList(report.evidence);
  const evidenceSection = evidenceList(report.evidence);
  const hasVideo = Boolean(report.videoPath);
  const allLogs = report.allConsoleLogs || [];
  const allEvents = report.allNetworkEvents || [];

  return `# ${report.title}

## Overview

| Field | Value |
| --- | --- |
| Severity | **${titleCaseSeverity(report.severity)}** |
| Category | ${titleCaseCategory(report.category)} |
| Reproducibility | ${report.reproducibilityConfidence} |
| URL | ${report.url || 'Unknown'} |
| Session ID | ${report.sessionId || 'Unknown'} |
| Step | ${report.stepIndex !== undefined ? `#${report.stepIndex + 1}` : 'Unknown'} |

## Environment & Browser

| Field | Value |
| --- | --- |
| Environment | ${report.environmentName} |
| Browser | ${report.browser || 'chromium'} |
| Viewport | ${report.viewport || 'desktop (1440×900)'} |
| Persona | ${report.persona || 'anonymous-visitor'} |

## Timestamps

| Event | Time |
| --- | --- |
| Session started | ${report.sessionStartedAt || 'Unknown'} |
| Issue discovered | ${report.discoveredAt || 'Unknown'} |

## Summary

${report.summary}

## Steps To Reproduce

${numberedSteps(report.reproductionSteps)}

## Expected Result

${report.expectedResult || 'Expected result was not recorded.'}

## Actual Result

${report.actualResult || report.summary}

## Video Recording

${hasVideo
  ? `Session video available: [Watch recording](${report.videoPath})\n\n> Video captures the entire session from start to the point where this issue was discovered.`
  : '- No video recording available for this session.\n  Enable **Screenshot capture** in the Command Center → Advanced Settings to record sessions.'
}

## Screenshots

${screenshotSection}

## Evidence

${evidenceSection}

## Console Logs

${consoleLogList(allLogs, true)}

## Failed Network Requests

${requestList(report.failedNetworkRequests)}

${allEvents.length > 0 ? `## All Network Activity (Step Context)

| Method | URL | Status |
| --- | --- | --- |
${allNetworkList(allEvents)}

` : ''}## Suspected Cause

${report.suspectedRootCause || 'Not yet isolated.'}

${report.category === 'network-error' ? `## Network Details

| Field | Value |
| --- | --- |
| Classification | ${report.apiClassification || report.networkIssueType || ''} |
| Request | \`${report.correlatedRequestMethod || ''} ${report.correlatedRequestUrl || ''}\` |
| Response time | ${report.responseTimeMs ? `${report.responseTimeMs}ms` : 'unknown'} |

### Recommendation

${report.recommendation || report.suspectedRootCause || 'Inspect API logs and client request handling.'}
` : ''}
${report.category === 'visual' ? `## Visual Details

| Field | Value |
| --- | --- |
| Viewport | ${report.viewport || ''} |
| Issue type | ${report.visualIssueType || ''} |
| Affected selector | ${report.affectedSelector || ''} |
| Visual diff ratio | ${report.visualDiffRatio !== undefined ? `${(report.visualDiffRatio * 100).toFixed(1)}%` : 'n/a'} |

### Recommendation

${report.recommendation || report.suspectedRootCause || 'Review layout and responsive behavior across target viewports.'}
` : ''}
${report.category === 'accessibility' ? `## Accessibility Details

| Field | Value |
| --- | --- |
| WCAG reference | ${report.wcagReference || 'Not recorded'} |
| Issue type | ${report.accessibilityIssueType || ''} |
| Affected selector | ${report.affectedSelector || ''} |
| Affected role | ${report.affectedRole || ''} |
| Affected name | ${report.affectedName || ''} |

### Recommendation

${report.recommendation || report.suspectedRootCause || 'Review the affected control against WCAG guidance.'}
` : ''}
${report.aiProbableCause ? `## AI Investigation Notes

| Field | Value |
| --- | --- |
| Probable cause | ${report.aiProbableCause} |
| Impacted functionality | ${report.aiImpactedFunctionality || ''} |
| Reproduction stability | ${report.aiReproductionStability || ''} |
| Suspected ownership | ${report.aiSuspectedOwnership || ''} |

${report.aiInvestigationNotes || ''}
` : ''}
## Generated Playwright Tests

${markdownList(report.generatedTestRefs)}
`.trimEnd() + '\n';
}

// ─── BugReporter class ────────────────────────────────────────────────────────

export class BugReporter {
  constructor(private readonly bugReportDirectory = 'reports/exploratory/bugs') {}

  async writeBugReports(session: ExplorationSession): Promise<BugReport[]> {
    await mkdir(this.bugReportDirectory, { recursive: true });

    const videoPath = await findVideoPath(session.evidenceDirectory ? session.evidenceDirectory.replace(/\/evidence$/, '') : undefined);
    const reports: BugReport[] = [];
    const reportableFindings = session.findings.filter((f) => f.status !== 'dismissed');

    for (const finding of reportableFindings) {
      const normalizedFinding = normalizeFinding(finding);
      Object.assign(finding, normalizedFinding);

      const id = `bug-${normalizedFinding.id}`;
      const reportPath = join(
        this.bugReportDirectory,
        `${sanitizeFilePart(normalizedFinding.severity, 12)}-${sanitizeFilePart(normalizedFinding.category, 24)}-${sanitizeFilePart(normalizedFinding.title, 64)}-${sanitizeFilePart(normalizedFinding.id, 64)}.md`,
      );

      // Resolve step index for timestamp correlation
      const stepIndex = normalizedFinding.stepId
        ? session.steps.findIndex((s) => s.id === normalizedFinding.stepId)
        : undefined;

      // Discover timestamp for this finding from the step
      const step = normalizedFinding.stepId
        ? session.steps.find((s) => s.id === normalizedFinding.stepId)
        : undefined;
      const discoveredAt = step?.startedAt || session.startedAt;

      const report: BugReport = {
        id,
        findingId: normalizedFinding.id,
        title: normalizedFinding.title,
        severity: normalizedFinding.severity,
        category: normalizedFinding.category,
        summary: normalizedFinding.description,
        environmentName: session.config.environmentName,
        url: normalizedFinding.url || session.currentUrl,
        reproductionSteps: normalizedFinding.reproductionSteps,
        expectedResult: normalizedFinding.expectedResult,
        actualResult: normalizedFinding.actualResult || normalizedFinding.description,
        evidence: evidenceFromStep(session, normalizedFinding),
        consoleLogs: errorLogsForFinding(session, normalizedFinding),
        allConsoleLogs: allLogsForFinding(session, normalizedFinding),
        failedNetworkRequests: failedRequestsForFinding(session, normalizedFinding),
        allNetworkEvents: allNetworkEventsForFinding(session, normalizedFinding),
        suspectedRootCause: normalizedFinding.suspectedRootCause,
        reproducibilityConfidence: inferReproducibilityConfidence(normalizedFinding),
        generatedTestRefs: session.generatedTests.map(
          (t) => `${t.filePath} (${t.status}, confidence: ${t.confidenceScore})`,
        ),
        // Session context
        sessionId: session.id,
        discoveredAt,
        sessionStartedAt: session.startedAt,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        browser: (session.config as any)?.browser || 'chromium',
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        viewport: normalizedFinding.viewport || (session.config as any)?.viewport || 'desktop',
        persona: session.config.personaId || session.explorationContext?.persona?.id,
        stepIndex: stepIndex !== undefined && stepIndex >= 0 ? stepIndex : undefined,
        videoPath,
        outputDir: session.evidenceDirectory?.replace(/\/evidence$/, '') || undefined,
        // Existing fields
        wcagReference: normalizedFinding.wcagReference,
        affectedSelector: normalizedFinding.affectedSelector,
        affectedRole: normalizedFinding.affectedRole,
        affectedName: normalizedFinding.affectedName,
        recommendation: normalizedFinding.recommendation,
        accessibilityIssueType: normalizedFinding.accessibilityIssueType,
        networkIssueType: normalizedFinding.networkIssueType,
        apiClassification: normalizedFinding.apiClassification,
        correlatedRequestUrl: normalizedFinding.correlatedRequestUrl,
        correlatedRequestMethod: normalizedFinding.correlatedRequestMethod,
        responseTimeMs: normalizedFinding.responseTimeMs,
        visualIssueType: normalizedFinding.visualIssueType,
        visualDiffRatio: normalizedFinding.visualDiffRatio,
        aiProbableCause: normalizedFinding.aiProbableCause,
        aiImpactedFunctionality: normalizedFinding.aiImpactedFunctionality,
        aiReproductionStability: normalizedFinding.aiReproductionStability,
        aiSuspectedOwnership: normalizedFinding.aiSuspectedOwnership,
        aiInvestigationNotes: normalizedFinding.aiInvestigationNotes,
        reportPath,
      };

      await writeFile(reportPath, reportBody(report), 'utf8');
      normalizedFinding.bugReportPath = reportPath;
      Object.assign(finding, normalizedFinding);
      reports.push(report);
    }

    session.bugReports = reports;
    return reports;
  }
}
