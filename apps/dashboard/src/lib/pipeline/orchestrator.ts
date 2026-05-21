/**
 * Pipeline orchestrator.
 *
 * Coordinates the five-step pipeline:
 *   1. Plan    — generate a structured test plan from the user story
 *   2. Explore — run autonomous exploratory testing
 *   3. Generate — synthesise session findings into Playwright specs
 *   4. Execute  — run the generated specs
 *   5. Heal     — auto-fix any failing tests
 *
 * Each step is implemented in its own module under `steps/`. This file only
 * handles the state-machine wiring and error handling.
 */
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  completePipeline,
  flushPipelineStepLogs,
  getPipeline,
  notifyPipelineUpdate,
  resetPipelineStepsFrom,
  updatePipeline,
  updatePipelineStep,
} from '../activePipelines';
import { emitActivity } from '../activityFeed';
import { workspaceRoot } from '../paths';
import { recordSession } from '../sessionMemory';
import { storyId } from '../storyParser';
import { sendWebhook } from './webhook';
import { stepPlan }     from './steps/planStep';
import { stepExplore }  from './steps/exploreStep';
import { stepGenerate } from './steps/generateStep';
import { stepExecute }  from './steps/executeStep';
import { stepHeal }     from './steps/healStep';
import type { ExplorationStartConfig, PipelineRun } from '../types';

function now() { return new Date().toISOString(); }

type StepName = 'plan' | 'explore' | 'generate' | 'execute' | 'heal';

export async function runPipeline(run: PipelineRun, config: ExplorationStartConfig): Promise<void> {
  emitActivity({
    type: 'pipeline', severity: 'info',
    message: `Pipeline started: ${run.story.title}`,
    detail:  `${run.environmentId} · ${run.personaId}`,
    href:    `/pipeline/${run.id}`,
  });

  updatePipeline(run.id, { status: 'running', explorationConfig: config });
  notifyPipelineUpdate(run.id);

  const outputDir = join(workspaceRoot(), 'reports', 'pipelines', run.id);
  await mkdir(outputDir, { recursive: true });

  const mark = {
    start: (name: StepName) => {
      updatePipelineStep(run.id, name, { status: 'running', startedAt: now() });
      notifyPipelineUpdate(run.id);
    },
    done: (name: StepName, summary: string, artifactPath?: string) => {
      updatePipelineStep(run.id, name, { status: 'done', endedAt: now(), summary, artifactPath });
      notifyPipelineUpdate(run.id);
    },
    fail: (name: StepName, summary: string) => {
      updatePipelineStep(run.id, name, { status: 'failed', endedAt: now(), summary });
      notifyPipelineUpdate(run.id);
    },
    skip: (name: StepName, summary: string) => {
      updatePipelineStep(run.id, name, { status: 'skipped', endedAt: now(), summary });
      notifyPipelineUpdate(run.id);
    },
  };

  // Determine resume point — allows retrying from a specific step
  const currentRun    = getPipeline(run.id) ?? run;
  const firstPending  = currentRun.steps.findIndex((s) => s.status === 'pending');
  const startFromIdx  = Math.max(0, firstPending);

  let testPlan    = '';
  let sessionId   = currentRun.sessionId ?? '';
  let specFiles   = currentRun.specFiles  ?? [];
  let specContent = currentRun.specContent ?? '';

  // Re-read artefacts from disk when resuming mid-pipeline
  if (startFromIdx > 0) {
    try { testPlan = await readFile(join(outputDir, 'test-plan.md'), 'utf8'); } catch { /* ok */ }
  }

  try {
    if (startFromIdx <= 0) {
      mark.start('plan');
      testPlan = await stepPlan(run.id, currentRun.story, currentRun.baseUrl, outputDir);
      mark.done('plan', `${(testPlan.match(/^###/gm) ?? []).length} scenario(s) generated`,
        join(workspaceRoot(), 'specs', `${storyId(currentRun.story)}-plan.md`));
    }

    if (startFromIdx <= 1) {
      mark.start('explore');
      sessionId = await stepExplore(run.id, currentRun.story, config);
      mark.done('explore', `Session ${sessionId} completed`);
    }

    if (startFromIdx <= 2) {
      mark.start('generate');
      const gen = await stepGenerate(run.id, currentRun.story, testPlan, sessionId, currentRun.baseUrl);
      specFiles   = [gen.specPath];
      specContent = gen.specContent;
      updatePipeline(run.id, { specFiles, specContent });
      mark.done('generate', `${specFiles.length} spec file(s) written`, gen.specPath);
    }

    if (startFromIdx <= 3) {
      mark.start('execute');
      const { passed, failures } = await stepExecute(run.id, specFiles, currentRun.personaId, outputDir);
      mark.done('execute', passed ? 'All tests passed ✓' : `${failures.length} test(s) failed`);

      mark.start('heal');
      if (!failures.length) {
        mark.skip('heal', 'No failures to heal');
      } else {
        const healed = await stepHeal(run.id, failures, currentRun.personaId, currentRun.baseUrl);
        mark.done('heal', `Healed ${healed}/${failures.length} test(s)`);
      }
    } else if (startFromIdx <= 4) {
      // Retrying from the heal step — re-run execute first for fresh failures
      mark.start('execute');
      const { passed, failures } = await stepExecute(run.id, specFiles, currentRun.personaId, outputDir);
      mark.done('execute', passed ? 'All tests passed ✓' : `${failures.length} test(s) failed`);

      mark.start('heal');
      if (!failures.length) {
        mark.skip('heal', 'No failures to heal');
      } else {
        const healed = await stepHeal(run.id, failures, currentRun.personaId, currentRun.baseUrl);
        mark.done('heal', `Healed ${healed}/${failures.length} test(s)`);
      }
    }

    flushPipelineStepLogs(run.id);
    completePipeline(run.id, 'done');
    notifyPipelineUpdate(run.id);

    // Persist knowledge to cross-session memory
    recordSession({
      visitedUrls: [], findingTitles: [],
      cluster: currentRun.environmentId,
      persona: currentRun.personaId,
      confirmedFlows: specFiles.length > 0 ? [`${currentRun.story.title} (spec generated)`] : [],
    }).catch(() => {});

    emitActivity({
      type: 'pipeline', severity: 'success',
      message: `Pipeline complete: ${currentRun.story.title}`,
      detail:  `${specFiles.length} spec(s) · ${currentRun.healedCount ?? 0} healed`,
      href:    `/pipeline/${run.id}`,
    });

    await sendWebhook(getPipeline(run.id) ?? run).catch(() => {});
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    const runningStep = getPipeline(run.id)?.steps.find((s) => s.status === 'running');
    if (runningStep) mark.fail(runningStep.name as StepName, msg);

    completePipeline(run.id, 'failed');
    notifyPipelineUpdate(run.id);

    emitActivity({
      type: 'pipeline', severity: 'error',
      message: `Pipeline failed: ${run.story.title}`,
      detail:  msg.slice(0, 100),
      href:    `/pipeline/${run.id}`,
    });

    await sendWebhook(getPipeline(run.id) ?? run).catch(() => {});
  }
}

/** Retry a pipeline from a named step (called by the retry-step API). */
export async function retryPipelineFromStep(pipelineId: string, stepName: string): Promise<void> {
  const run = getPipeline(pipelineId);
  if (!run) throw new Error(`Pipeline ${pipelineId} not found`);
  if (!run.explorationConfig) throw new Error('No stored exploration config — cannot retry');

  resetPipelineStepsFrom(pipelineId, stepName);
  notifyPipelineUpdate(pipelineId);

  runPipeline(run, run.explorationConfig as ExplorationStartConfig).catch((e) => {
    console.error('[pipeline] Retry error:', e);
  });
}
