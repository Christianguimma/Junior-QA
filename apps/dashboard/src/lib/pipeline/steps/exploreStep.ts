import { appendPipelineStepLog, flushPipelineStepLogs, notifyPipelineUpdate, updatePipeline } from '../../activePipelines';
import { startExploration } from '../../explorationRunner';
import { buildStoryDirective } from '../../storyParser';
import { getActiveSession } from '../../activeSessions';
import type { ExplorationStartConfig, UserStory } from '../../types';

export async function stepExplore(
  pipelineId: string,
  story: UserStory,
  config: ExplorationStartConfig,
): Promise<string> {
  appendPipelineStepLog(pipelineId, 'explore', `[EXPLORE] Starting autonomous exploration of ${config.baseUrl}`);
  notifyPipelineUpdate(pipelineId);

  const sessionId = await startExploration({
    ...config,
    goalDescription: buildStoryDirective(story),
  });

  updatePipeline(pipelineId, { sessionId });
  appendPipelineStepLog(pipelineId, 'explore', `[EXPLORE] Session started: ${sessionId}`);
  notifyPipelineUpdate(pipelineId);

  // Poll until the session completes (budget: duration + 2 min buffer)
  const maxWaitMs = ((config.maxDurationMinutes ?? 10) + 2) * 60_000;
  const pollIntervalMs = 4_000;
  const deadline = Date.now() + maxWaitMs;

  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, pollIntervalMs));
    const session = getActiveSession(sessionId);
    if (!session) break;
    if (session.currentAction) {
      appendPipelineStepLog(pipelineId, 'explore', `[EXPLORE] ${session.currentAction}`);
      notifyPipelineUpdate(pipelineId);
    }
    if (['completed', 'stopped', 'failed'].includes(session.status)) break;
  }

  appendPipelineStepLog(pipelineId, 'explore', `[EXPLORE] Session complete: ${sessionId}`);
  flushPipelineStepLogs(pipelineId);
  notifyPipelineUpdate(pipelineId);

  return sessionId;
}
