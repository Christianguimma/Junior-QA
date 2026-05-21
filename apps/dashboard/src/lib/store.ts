import { readdir, readFile, stat } from 'node:fs/promises';
import { basename, dirname } from 'node:path';
import { join } from 'node:path';
import { listActiveSessions } from './activeSessions';
import { parseBugReportMarkdown, parseSessionReport } from './parsers/reportParser';
import { sessionFromMemoryFile, type SessionMemoryFile } from './parsers/sessionMemoryParser';
import { reportDirectories } from './paths';
import { withCache } from './sessionCache';
import type {
  DashboardBugReport,
  DashboardCoverage,
  DashboardFinding,
  DashboardGeneratedTest,
  DashboardSession,
  OverviewStats,
} from './types';

async function walkFiles(dir: string, matcher: (name: string) => boolean): Promise<string[]> {
  const results: string[] = [];
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...(await walkFiles(fullPath, matcher)));
      } else if (matcher(entry.name)) {
        results.push(fullPath);
      }
    }
  } catch {
    return [];
  }
  return results;
}

const SESSION_CACHE_TTL = 30_000; // 30 seconds

export async function loadAllSessions(): Promise<DashboardSession[]> {
  return withCache('sessions:all', SESSION_CACHE_TTL, _loadAllSessions);
}

async function _loadAllSessions(): Promise<DashboardSession[]> {
  const sessions = new Map<string, DashboardSession>();

  for (const dir of reportDirectories()) {
    const memoryFiles = await walkFiles(dir, (name) => name === 'session-memory.json');
    for (const file of memoryFiles) {
      try {
        if (basename(dirname(file)) === 'exploratory') {
          continue;
        }
        const raw = JSON.parse(await readFile(file, 'utf8')) as SessionMemoryFile;
        const session = sessionFromMemoryFile(raw, file);
        session.outputDir = dirname(file);

        // Enrich with run-config.json for real goal name + outputDir
        try {
          const runConfigPath = join(dirname(file), 'run-config.json');
          const runConfig = JSON.parse(await readFile(runConfigPath, 'utf8'));
          if (runConfig.goalDescription) session.goalName = runConfig.goalDescription;
          if (runConfig.baseUrl) session.baseUrl = runConfig.baseUrl;
          if (runConfig.environmentId) session.environment = runConfig.environmentId;
          if (runConfig.personaId) session.persona = runConfig.personaId;
          if (runConfig.browser) session.browser = runConfig.browser;
          if (runConfig.viewport) session.viewport = runConfig.viewport;
          session.config = runConfig;
        } catch { /* run-config.json optional */ }

        // Load persisted logs if available
        try {
          const logsRaw = JSON.parse(await readFile(join(dirname(file), 'session-logs.json'), 'utf8'));
          if (Array.isArray(logsRaw)) session.logs = logsRaw;
        } catch { /* session-logs.json optional */ }

        sessions.set(raw.sessionId, session);
      } catch {
        // ignore malformed
      }
    }

    const reportFiles = await walkFiles(dir, (name) => name.endsWith('.md') && !name.includes('bug'));
    for (const file of reportFiles) {
      if (file.includes('/bugs/')) continue;
      try {
        const markdown = await readFile(file, 'utf8');
        if (!markdown.includes('# Exploratory Session Report')) continue;
        const parsed = parseSessionReport(markdown, file);
        if (!parsed.id) continue;
        const reportDir = dirname(file);
        const existing =
          sessions.get(parsed.id) ||
          Array.from(sessions.values()).find((session) => session.outputDir === reportDir || session.reportPath === join(reportDir, 'session-memory.json'));
        const mergedId = existing?.id || parsed.id;
        const merged: DashboardSession = {
          ...(existing || { id: parsed.id, goalId: parsed.goalId || parsed.id, findingsCount: 0, generatedTestsCount: 0, status: 'completed', startedAt: new Date().toISOString() }),
          ...parsed,
          id: mergedId,
          goalId: parsed.goalId || parsed.id,
          findings: parsed.findings || existing?.findings,
          generatedTests: parsed.generatedTests || existing?.generatedTests,
          findingsCount: parsed.findings?.length ?? existing?.findingsCount ?? 0,
          generatedTestsCount: parsed.generatedTests?.length ?? existing?.generatedTestsCount ?? 0,
          outputDir: existing?.outputDir || reportDir,
        };
        sessions.set(mergedId, merged);
        if (mergedId !== parsed.id) sessions.delete(parsed.id);
      } catch {
        // ignore
      }
    }
  }

  for (const active of listActiveSessions()) {
    sessions.set(active.id, { ...sessions.get(active.id), ...active });
  }

  return Array.from(sessions.values()).sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''));
}

export async function loadSession(sessionId: string): Promise<DashboardSession | undefined> {
  const sessions = await loadAllSessions();
  return sessions.find((session) => session.id === sessionId || session.id.includes(sessionId));
}

export async function loadAllFindings(): Promise<DashboardFinding[]> {
  const sessions = await loadAllSessions();
  return annotateDuplicateFindings(sessions);
}

function normalizeFindingText(value?: string) {
  return (value || 'unknown').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() || 'unknown';
}

function pathnameOf(url?: string) {
  if (!url) return 'unknown';
  try {
    return new URL(url).pathname || '/';
  } catch {
    return normalizeFindingText(url);
  }
}

function findingDuplicateKey(finding: DashboardFinding) {
  return [
    normalizeFindingText(finding.category),
    normalizeFindingText(finding.type),
    normalizeFindingText(finding.title),
    pathnameOf(finding.url),
  ].join('::');
}

function annotateDuplicateFindings(sessions: DashboardSession[]): DashboardFinding[] {
  const sessionStartedAt = new Map(sessions.map((session) => [session.id, session.startedAt || '']));
  const findings = sessions.flatMap((session) => session.findings || []);
  const firstByKey = new Map<string, DashboardFinding>();
  const countByKey = new Map<string, number>();

  for (const finding of findings) {
    const key = findingDuplicateKey(finding);
    countByKey.set(key, (countByKey.get(key) || 0) + 1);
  }

  const chronological = [...findings].sort((a, b) => {
    const dateCompare = (sessionStartedAt.get(a.sessionId) || '').localeCompare(sessionStartedAt.get(b.sessionId) || '');
    return dateCompare || a.id.localeCompare(b.id);
  });

  for (const finding of chronological) {
    const key = findingDuplicateKey(finding);
    if (!firstByKey.has(key)) {
      firstByKey.set(key, finding);
    }
  }

  return findings.map((finding) => {
    const key = findingDuplicateKey(finding);
    const original = firstByKey.get(key);
    const duplicateCount = countByKey.get(key) || 1;
    const isDuplicate = Boolean(original && original.id !== finding.id);

    return {
      ...finding,
      duplicateGroupId: key,
      duplicateCount,
      isDuplicate,
      duplicateOfId: isDuplicate ? original?.id : undefined,
      duplicateOfTitle: isDuplicate ? original?.title : undefined,
      duplicateOfSessionId: isDuplicate ? original?.sessionId : undefined,
    };
  });
}

export async function loadBugReports(): Promise<DashboardBugReport[]> {
  const sessions = await loadAllSessions();

  // Build a lookup: sessionId → session, and outputDir → session
  const sessionById = new Map(sessions.map((s) => [s.id, s]));
  const sessionByOutputDir = new Map(sessions.filter((s) => s.outputDir).map((s) => [s.outputDir!, s]));

  const reports: DashboardBugReport[] = [];
  const seen = new Set<string>();

  for (const dir of reportDirectories()) {
    const bugFiles = await walkFiles(join(dir, 'bugs'), (name) => name.endsWith('.md'));
    const altBugFiles = await walkFiles(dir, (name) => name.endsWith('.md') && name.includes('bug'));

    for (const file of [...bugFiles, ...altBugFiles]) {
      if (seen.has(file)) continue;
      seen.add(file);
      try {
        const markdown = await readFile(file, 'utf8');
        if (!markdown.startsWith('# ')) continue;
        const report = parseBugReportMarkdown(markdown, file);

        // Correlate with session if not already captured in markdown
        let session = report.sessionId ? sessionById.get(report.sessionId) : undefined;

        // Try to find the session by output directory hierarchy (file is in outputDir/bugs/*.md)
        if (!session) {
          const bugsDir = file.replace(/\/bugs\/[^/]+$/, '');
          session = sessionByOutputDir.get(bugsDir);
        }

        // Backfill fields from session if the markdown doesn't have them (older reports)
        if (session) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const r = report as any;
          if (!r.sessionId) r.sessionId = session.id;
          if (!r.environment) r.environment = session.environment;
          if (!r.browser) r.browser = session.browser;
          if (!r.viewport) r.viewport = session.viewport;
          if (!r.persona) r.persona = session.persona;
          if (!r.sessionStartedAt) r.sessionStartedAt = session.startedAt;
          if (!r.videoPath && session.id) r.videoPath = `/api/sessions/${session.id}/video`;
          if (!r.screenshots?.length) r.screenshots = [];
        }

        reports.push(report);
      } catch {
        // ignore malformed
      }
    }
  }

  return reports;
}

export async function loadGeneratedTests(): Promise<DashboardGeneratedTest[]> {
  const sessions = await loadAllSessions();
  return sessions.flatMap((session) =>
    (session.generatedTests || []).map((test) => ({ ...test, sessionId: session.id })),
  );
}

export async function aggregateCoverage(): Promise<DashboardCoverage> {
  const sessions = await loadAllSessions();
  const visited = new Set<string>();
  const exploredAreas = new Set<string>();
  const unexploredAreas = new Set<string>();
  const byBrowser: Record<string, number> = {};
  const byPersona: Record<string, number> = {};
  const byViewport: Record<string, number> = {};

  let pagesVisited = 0;
  let interactiveExplored = 0;
  let interactiveSeen = 0;
  let formsTested = 0;
  let formsEncountered = 0;

  for (const session of sessions) {
    const coverage = session.coverage;
    if (!coverage) continue;
    pagesVisited += coverage.pagesVisited;
    interactiveExplored += coverage.interactiveElementsExplored;
    interactiveSeen += coverage.interactiveElementsSeen;
    formsTested += coverage.formsTested;
    formsEncountered += coverage.formsEncountered;
    coverage.visitedUrls.forEach((url) => visited.add(url));
    coverage.exploredAreas.forEach((area) => exploredAreas.add(area));
    coverage.unexploredAreas.forEach((area) => unexploredAreas.add(area));
    if (session.browser) byBrowser[session.browser] = (byBrowser[session.browser] || 0) + 1;
    if (session.persona) byPersona[session.persona] = (byPersona[session.persona] || 0) + 1;
    if (session.viewport) byViewport[session.viewport] = (byViewport[session.viewport] || 0) + 1;
  }

  return {
    pagesVisited,
    uniquePagesVisited: visited.size,
    interactiveElementsExplored: interactiveExplored,
    interactiveElementsSeen: interactiveSeen,
    explorationPercentage: interactiveSeen ? Math.round((interactiveExplored / interactiveSeen) * 100) : 0,
    formsTested,
    formsEncountered,
    exploredAreas: Array.from(exploredAreas),
    unexploredAreas: Array.from(unexploredAreas),
    visitedUrls: Array.from(visited),
    byBrowser,
    byPersona,
    byViewport,
  };
}

export async function loadOverview(): Promise<OverviewStats> {
  const sessions = await loadAllSessions();
  const findings = await loadAllFindings();
  const tests = await loadGeneratedTests();
  const coverage = await aggregateCoverage();

  const findingsBySeverity = {
    critical: findings.filter((f) => f.severity === 'critical').length,
    high: findings.filter((f) => f.severity === 'high').length,
    medium: findings.filter((f) => f.severity === 'medium').length,
    low: findings.filter((f) => f.severity === 'low').length,
  };

  const recentHighRiskAreas = coverage.unexploredAreas.slice(0, 6).map((area) => ({
    area,
    score: 70,
    sessions: sessions.filter((session) => session.coverage?.unexploredAreas.includes(area)).length,
  }));

  return {
    totalSessions: sessions.length,
    totalFindings: findings.length,
    findingsBySeverity,
    generatedTestsPassed: tests.filter((test) => test.status === 'passed').length,
    generatedTestsFailed: tests.filter((test) => test.status === 'failed').length,
    coverageByBrowser: Object.entries(coverage.byBrowser).map(([name, value]) => ({ name, value })),
    coverageByPersona: Object.entries(coverage.byPersona).map(([name, value]) => ({ name, value })),
    recentHighRiskAreas,
    activeSessions: listActiveSessions().filter((session) => session.status === 'running').length,
  };
}

export async function fileExists(path: string) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}
