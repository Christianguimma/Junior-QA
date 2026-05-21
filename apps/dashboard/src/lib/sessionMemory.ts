/**
 * Cross-session knowledge store.
 * Persists discovered routes, common findings, broken areas, and working
 * flows across sessions so the agent can bias exploration toward uncovered areas.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { workspaceRoot } from './paths';

export interface AppKnowledge {
  /** Route patterns discovered across all sessions */
  knownRoutes: string[];
  /** Persisted finding titles (for dedup) */
  knownFindingTitles: string[];
  /** Areas repeatedly reported as broken */
  brokenAreas: Array<{ area: string; count: number; lastSeen: string }>;
  /** Working user flows confirmed OK */
  confirmedFlows: string[];
  /** Clusters + personas successfully tested */
  testedCombinations: Array<{ cluster: string; persona: string; lastTestedAt: string }>;
  updatedAt: string;
}

const MEMORY_FILE = () => join(workspaceRoot(), 'memory', 'app-knowledge.json');

let _cache: AppKnowledge | null = null;

const DEFAULT: AppKnowledge = {
  knownRoutes: [],
  knownFindingTitles: [],
  brokenAreas: [],
  confirmedFlows: [],
  testedCombinations: [],
  updatedAt: new Date().toISOString(),
};

export async function loadAppKnowledge(): Promise<AppKnowledge> {
  if (_cache) return _cache;
  try {
    const raw = await readFile(MEMORY_FILE(), 'utf8');
    _cache = JSON.parse(raw) as AppKnowledge;
    return _cache;
  } catch {
    _cache = { ...DEFAULT };
    return _cache;
  }
}

export async function saveAppKnowledge(k: AppKnowledge): Promise<void> {
  _cache = { ...k, updatedAt: new Date().toISOString() };
  try {
    await mkdir(join(workspaceRoot(), 'memory'), { recursive: true });
    await writeFile(MEMORY_FILE(), JSON.stringify(_cache, null, 2), 'utf8');
  } catch { /* non-critical */ }
}

export async function recordSession(opts: {
  visitedUrls: string[];
  findingTitles: string[];
  cluster: string;
  persona: string;
  brokenAreas?: string[];
  confirmedFlows?: string[];
}): Promise<void> {
  const k = await loadAppKnowledge();

  // Merge routes (deduplicated, normalised)
  const newRoutes = opts.visitedUrls
    .map((u) => { try { return new URL(u).pathname; } catch { return u; } })
    .filter((p) => !k.knownRoutes.includes(p));
  k.knownRoutes = [...new Set([...k.knownRoutes, ...newRoutes])].slice(0, 500);

  // Merge finding titles
  k.knownFindingTitles = [...new Set([...k.knownFindingTitles, ...opts.findingTitles])].slice(0, 1000);

  // Update broken areas
  for (const area of (opts.brokenAreas ?? [])) {
    const existing = k.brokenAreas.find((b) => b.area === area);
    if (existing) {
      existing.count++;
      existing.lastSeen = new Date().toISOString();
    } else {
      k.brokenAreas.push({ area, count: 1, lastSeen: new Date().toISOString() });
    }
  }
  k.brokenAreas = k.brokenAreas.sort((a, b) => b.count - a.count).slice(0, 50);

  // Confirmed flows
  k.confirmedFlows = [...new Set([...k.confirmedFlows, ...(opts.confirmedFlows ?? [])])].slice(0, 100);

  // Tested combos
  const comboKey = `${opts.cluster}::${opts.persona}`;
  const existingCombo = k.testedCombinations.find((c) => `${c.cluster}::${c.persona}` === comboKey);
  if (existingCombo) {
    existingCombo.lastTestedAt = new Date().toISOString();
  } else {
    k.testedCombinations.push({ cluster: opts.cluster, persona: opts.persona, lastTestedAt: new Date().toISOString() });
  }

  await saveAppKnowledge(k);
}

/** Build a context string for injecting into LLM prompts */
export async function buildMemoryContext(): Promise<string> {
  const k = await loadAppKnowledge();
  const lines: string[] = [];

  if (k.knownRoutes.length) {
    lines.push(`Known routes (${k.knownRoutes.length} discovered):`);
    lines.push(k.knownRoutes.slice(0, 30).map((r) => `  - ${r}`).join('\n'));
  }

  if (k.brokenAreas.length) {
    lines.push(`\nPreviously broken areas (check these early):`);
    lines.push(k.brokenAreas.slice(0, 10).map((b) => `  - ${b.area} (reported ${b.count}x)`).join('\n'));
  }

  if (k.confirmedFlows.length) {
    lines.push(`\nConfirmed working flows (can skip regression):`);
    lines.push(k.confirmedFlows.slice(0, 10).map((f) => `  - ${f}`).join('\n'));
  }

  const dupCount = k.knownFindingTitles.length;
  if (dupCount) {
    lines.push(`\n${dupCount} known findings already recorded — avoid reporting duplicates.`);
  }

  return lines.join('\n') || '(No prior knowledge — this is the first session)';
}

/** Check if a finding title is likely a duplicate */
export async function isDuplicateFinding(title: string): Promise<boolean> {
  const k = await loadAppKnowledge();
  const normalised = title.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
  return k.knownFindingTitles.some((known) => {
    const knownNorm = known.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
    // Simple overlap check: >70% word overlap
    const titleWords = new Set(normalised.split(' ').filter((w) => w.length > 3));
    const knownWords = new Set(knownNorm.split(' ').filter((w) => w.length > 3));
    if (titleWords.size === 0) return false;
    const overlap = [...titleWords].filter((w) => knownWords.has(w)).length;
    return overlap / titleWords.size > 0.7;
  });
}
