/**
 * Pipeline run factory.
 * Creates the initial PipelineRun shape that gets registered and persisted.
 */
import type { PipelineRun, UserStory } from '../types';

function now() { return new Date().toISOString(); }

export function createPipelineRun(
  story: UserStory,
  baseUrl: string,
  environmentId: string,
  personaId: string,
): PipelineRun {
  return {
    id: `pipeline-${Date.now()}`,
    story,
    baseUrl,
    environmentId,
    personaId,
    status: 'pending',
    createdAt: now(),
    specFiles: [],
    healedCount: 0,
    steps: [
      { name: 'plan',     label: 'Test Plan',      status: 'pending', logs: [] },
      { name: 'explore',  label: 'Explore',        status: 'pending', logs: [] },
      { name: 'generate', label: 'Generate Tests', status: 'pending', logs: [] },
      { name: 'execute',  label: 'Execute',        status: 'pending', logs: [] },
      { name: 'heal',     label: 'Heal Failures',  status: 'pending', logs: [] },
    ],
  };
}
