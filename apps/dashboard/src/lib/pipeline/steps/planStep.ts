import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { appendPipelineStepLog, flushPipelineStepLogs, notifyPipelineUpdate } from '../../activePipelines';
import { workspaceRoot } from '../../paths';
import { callLlm } from '../../llm';
import { buildPlannerPrompt, storyId } from '../../storyParser';
import { buildMemoryContext } from '../../sessionMemory';
import { getBrowserSnapshot, fetchPageContext } from '../browserSnapshot';
import type { UserStory } from '../../types';

export async function stepPlan(
  pipelineId: string,
  story: UserStory,
  baseUrl: string,
  outputDir: string,
): Promise<string> {
  appendPipelineStepLog(pipelineId, 'plan', `[PLAN] Capturing live page snapshot from ${baseUrl}…`);
  notifyPipelineUpdate(pipelineId);

  // Real browser snapshot first; fall back to HTML fetch
  const pageContext = await getBrowserSnapshot(baseUrl, outputDir).catch(() => fetchPageContext(baseUrl));
  appendPipelineStepLog(pipelineId, 'plan', `[PLAN] Page context captured (${pageContext.split('\n').length} lines)`);

  // Enrich with cross-session memory
  const memoryContext = await buildMemoryContext().catch(() => '');
  if (memoryContext && !memoryContext.includes('No prior knowledge')) {
    appendPipelineStepLog(pipelineId, 'plan', '[PLAN] Cross-session memory loaded');
  }
  const enrichedContext = [pageContext, memoryContext ? `\n## Prior knowledge\n${memoryContext}` : '']
    .filter(Boolean).join('\n');

  appendPipelineStepLog(pipelineId, 'plan', `[PLAN] Generating test plan for: "${story.title}"`);
  notifyPipelineUpdate(pipelineId);

  const plan = await callLlm(
    buildPlannerPrompt(story, enrichedContext),
    `Generate a comprehensive test plan for the story: "${story.title}"`,
  );

  // Write plan to pipeline output directory
  await writeFile(join(outputDir, 'test-plan.md'), plan, 'utf8');

  // Mirror to specs/ for playwright-test-planner compatibility
  const specsDir = join(workspaceRoot(), 'specs');
  await mkdir(specsDir, { recursive: true });
  await writeFile(join(specsDir, `${storyId(story)}-plan.md`), plan, 'utf8');

  const scenarioCount = (plan.match(/^###/gm) ?? []).length;
  appendPipelineStepLog(pipelineId, 'plan', `[PLAN] ${scenarioCount} scenario(s) written`);
  flushPipelineStepLogs(pipelineId);
  notifyPipelineUpdate(pipelineId);

  return plan;
}
