/**
 * Persistent route knowledge base.
 * Tracks visited URLs across sessions, finding counts, and exploration risk scores.
 * Stored as JSON on disk so it survives server restarts.
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { defaultSettings } from './paths';

export interface RouteRecord {
  url: string;
  /** Normalised path (without query params) */
  path: string;
  /** Number of times visited across all sessions */
  visitCount: number;
  /** Total findings found on this route */
  findingCount: number;
  /** Highest severity finding seen on this route */
  maxSeverity: 'critical' | 'high' | 'medium' | 'low' | 'none';
  /** Sessions that visited this route */
  sessionIds: string[];
  lastVisited: string;
  /** Risk score: 0–100. High visit count + findings = high risk */
  riskScore: number;
}

export interface RouteMap {
  updatedAt: string;
  routes: Record<string, RouteRecord>;
}

function mapPath(): string {
  const settings = defaultSettings();
  return join(settings.reportsDirectory, '..', '..', 'apps', 'dashboard', 'data', 'route-map.json');
}

export async function loadRouteMap(): Promise<RouteMap> {
  try {
    const raw = await readFile(mapPath(), 'utf8');
    return JSON.parse(raw) as RouteMap;
  } catch {
    return { updatedAt: new Date().toISOString(), routes: {} };
  }
}

export async function saveRouteMap(map: RouteMap): Promise<void> {
  const path = mapPath();
  await mkdir(join(path, '..'), { recursive: true });
  await writeFile(path, JSON.stringify(map, null, 2));
}

function normalisePath(rawUrl: string): string {
  try {
    const u = new URL(rawUrl);
    return `${u.hostname}${u.pathname}`;
  } catch {
    return rawUrl;
  }
}

function severityRank(s: RouteRecord['maxSeverity']): number {
  return { critical: 4, high: 3, medium: 2, low: 1, none: 0 }[s];
}

function calcRisk(record: RouteRecord): number {
  const findingWeight = Math.min(record.findingCount * 20, 60);
  const severityWeight = severityRank(record.maxSeverity) * 10;
  const freshnessPenalty = record.visitCount === 0 ? 30 : 0;
  return Math.min(100, Math.round(findingWeight + severityWeight + freshnessPenalty));
}

/** Merge a session's visited URLs + findings into the route map. */
export async function mergeSessionIntoRouteMap(
  sessionId: string,
  visitedUrls: string[],
  findings: Array<{ url?: string; severity: string }>,
): Promise<void> {
  const map = await loadRouteMap();

  const findingsByUrl = new Map<string, string[]>();
  for (const f of findings) {
    if (!f.url) continue;
    const key = normalisePath(f.url);
    if (!findingsByUrl.has(key)) findingsByUrl.set(key, []);
    findingsByUrl.get(key)!.push(f.severity);
  }

  for (const rawUrl of visitedUrls) {
    const path = normalisePath(rawUrl);
    const existing = map.routes[path] ?? {
      url: rawUrl,
      path,
      visitCount: 0,
      findingCount: 0,
      maxSeverity: 'none' as const,
      sessionIds: [],
      lastVisited: '',
      riskScore: 0,
    };

    existing.visitCount += 1;
    existing.lastVisited = new Date().toISOString();
    if (!existing.sessionIds.includes(sessionId)) {
      existing.sessionIds.push(sessionId);
    }

    const urlFindings = findingsByUrl.get(path) ?? [];
    existing.findingCount += urlFindings.length;

    const SEVERITY_ORDER = ['critical', 'high', 'medium', 'low', 'none'];
    for (const sev of urlFindings) {
      const normalized = sev.toLowerCase() as RouteRecord['maxSeverity'];
      if (SEVERITY_ORDER.indexOf(normalized) < SEVERITY_ORDER.indexOf(existing.maxSeverity)) {
        existing.maxSeverity = normalized;
      }
    }

    existing.riskScore = calcRisk(existing);
    map.routes[path] = existing;
  }

  map.updatedAt = new Date().toISOString();
  await saveRouteMap(map);
}
