import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { workspaceRoot } from './paths';
import type { PipelineRun, PipelineStepRecord, PipelineStatus } from './types';

/** In-memory pipeline store (single process, local only) */
const pipelines = new Map<string, PipelineRun>();

// ─── Disk persistence ─────────────────────────────────────────────────────────

function pipelineFile(id: string): string {
  return join(workspaceRoot(), 'reports', 'pipelines', id, 'pipeline.json');
}

/** Write a single pipeline run to disk */
async function saveToDisk(id: string): Promise<void> {
  const run = pipelines.get(id);
  if (!run) return;
  try {
    const dir = join(workspaceRoot(), 'reports', 'pipelines', id);
    await mkdir(dir, { recursive: true });
    await writeFile(pipelineFile(id), JSON.stringify(run, null, 2), 'utf8');
  } catch { /* non-critical */ }
}

/**
 * Load all persisted pipeline runs from disk.
 * Call this once at server startup (e.g. in the /api/pipeline/list route).
 */
export async function loadAllPipelinesFromDisk(): Promise<void> {
  try {
    const base = join(workspaceRoot(), 'reports', 'pipelines');
    const entries = await readdir(base, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory() || pipelines.has(entry.name)) continue;
      try {
        const raw = await readFile(pipelineFile(entry.name), 'utf8');
        const run = JSON.parse(raw) as PipelineRun;
        pipelines.set(run.id, run);
      } catch { /* corrupt or missing */ }
    }
  } catch { /* base dir doesn't exist yet */ }
}

// ─── CRUD ─────────────────────────────────────────────────────────────────────

export function registerPipeline(run: PipelineRun): void {
  pipelines.set(run.id, run);
  saveToDisk(run.id).catch(() => {});
}

export function getPipeline(id: string): PipelineRun | undefined {
  return pipelines.get(id);
}

export function listPipelines(): PipelineRun[] {
  return [...pipelines.values()].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function updatePipeline(id: string, patch: Partial<PipelineRun>): void {
  const run = pipelines.get(id);
  if (!run) return;
  pipelines.set(id, { ...run, ...patch });
  saveToDisk(id).catch(() => {});
}

export function updatePipelineStep(
  id: string,
  stepName: string,
  patch: Partial<PipelineStepRecord>,
): void {
  const run = pipelines.get(id);
  if (!run) return;
  pipelines.set(id, {
    ...run,
    steps: run.steps.map((s) => (s.name === stepName ? { ...s, ...patch } : s)),
  });
  saveToDisk(id).catch(() => {});
}

export function appendPipelineStepLog(id: string, stepName: string, line: string): void {
  const run = pipelines.get(id);
  if (!run) return;
  pipelines.set(id, {
    ...run,
    steps: run.steps.map((s) =>
      s.name === stepName ? { ...s, logs: [...s.logs, line] } : s,
    ),
  });
  // Intentionally skip saveToDisk on every log line (too frequent).
  // The pipeline.json will be flushed on status changes.
}

export function flushPipelineStepLogs(id: string): void {
  saveToDisk(id).catch(() => {});
}

export function completePipeline(id: string, status: PipelineStatus): void {
  const run = pipelines.get(id);
  if (!run) return;
  pipelines.set(id, { ...run, status, endedAt: new Date().toISOString() });
  saveToDisk(id).catch(() => {});
}

/** Reset a step (and all subsequent steps) to pending so it can be retried */
export function resetPipelineStepsFrom(id: string, fromStepName: string): void {
  const run = pipelines.get(id);
  if (!run) return;
  let found = false;
  const steps = run.steps.map((s) => {
    if (s.name === fromStepName) found = true;
    if (found) return { ...s, status: 'pending' as const, startedAt: undefined, endedAt: undefined, summary: undefined, logs: [] };
    return s;
  });
  pipelines.set(id, { ...run, status: 'running', endedAt: undefined, steps });
  saveToDisk(id).catch(() => {});
}

// ─── SSE subscribers ──────────────────────────────────────────────────────────

const subscribers = new Map<string, Set<(data: string) => void>>();

export function subscribePipeline(id: string, cb: (data: string) => void): () => void {
  if (!subscribers.has(id)) subscribers.set(id, new Set());
  subscribers.get(id)!.add(cb);
  return () => subscribers.get(id)?.delete(cb);
}

export function notifyPipelineUpdate(id: string): void {
  const run = pipelines.get(id);
  if (!run) return;
  const data = JSON.stringify(run);
  subscribers.get(id)?.forEach((cb) => cb(data));
}
