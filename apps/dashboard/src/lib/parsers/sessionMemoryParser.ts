import type { DashboardGeneratedTest, DashboardSession } from '../types';

export interface SessionMemoryFile {
  sessionId: string;
  goalId?: string;
  status: string;
  savedAt?: string;
  stopReason?: string;
  currentUrl?: string;
  memoryNotes?: string[];
  findingsCount: number;
  generatedTestsCount: number;
  generatedTests?: Array<{
    id: string;
    title: string;
    filePath: string;
    status?: string;
    flowCategory?: string;
    confidence?: string;
  }>;
  memory?: {
    visitedUrls: string[];
    exploredPages: string[];
    pendingAreas: string[];
    notes: string[];
    testedNavigationPaths: Array<{ fromUrl: string; toUrl: string }>;
  };
  coverage?: {
    pagesVisited: number;
    uniquePagesVisited: number;
    interactiveElementsExplored: number;
    interactiveElementsSeen: number;
    explorationPercentage: number;
    formsEncountered: number;
    formsTested: number;
    exploredAreas: string[];
    unexploredAreas: string[];
    findingsCount: number;
  };
}

function timestampFromSessionId(sessionId: string) {
  const match = sessionId.match(/(\d{13})/);
  if (!match) return new Date().toISOString();

  const timestamp = Number(match[1]);
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

export function sessionFromMemoryFile(file: SessionMemoryFile, filePath: string): DashboardSession {
  const visitedUrls = file.memory?.visitedUrls || (file.currentUrl ? [file.currentUrl] : []);
  const coverage = file.coverage;
  const savedAt = file.savedAt || timestampFromSessionId(file.sessionId);
  return {
    id: file.sessionId,
    goalId: file.goalId || file.sessionId,
    goalName: file.goalId || file.sessionId,
    status: (file.status as DashboardSession['status']) || 'completed',
    startedAt: savedAt,
    endedAt: file.savedAt,
    findingsCount: file.findingsCount ?? 0,
    generatedTestsCount: file.generatedTestsCount ?? file.generatedTests?.length ?? 0,
    generatedTests: (file.generatedTests || []).map((test) => ({
      id: test.id,
      sessionId: file.sessionId,
      title: test.title,
      filePath: test.filePath,
      status: (test.status as DashboardGeneratedTest['status']) || 'draft',
      flowCategory: test.flowCategory || 'successful-flow',
      confidence: (test.confidence as DashboardGeneratedTest['confidence']) || 'medium',
    })),
    stopReason: file.stopReason,
    memoryNotes: file.memory?.notes || file.memoryNotes || [],
    reportPath: filePath,
    currentUrl: file.currentUrl || visitedUrls.at(-1),
    coverage: {
      pagesVisited: coverage?.pagesVisited || visitedUrls.length,
      uniquePagesVisited: coverage?.uniquePagesVisited || new Set(visitedUrls).size,
      interactiveElementsExplored: coverage?.interactiveElementsExplored || 0,
      interactiveElementsSeen: coverage?.interactiveElementsSeen || 0,
      explorationPercentage: coverage?.explorationPercentage || 0,
      formsTested: coverage?.formsTested || 0,
      formsEncountered: coverage?.formsEncountered || 0,
      exploredAreas: coverage?.exploredAreas || [],
      unexploredAreas: coverage?.unexploredAreas || [],
      visitedUrls,
      byBrowser: {},
      byPersona: {},
      byViewport: {},
    },
  };
}
