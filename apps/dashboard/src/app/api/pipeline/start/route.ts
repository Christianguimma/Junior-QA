import { NextRequest, NextResponse } from 'next/server';
import type { UserStory, ExplorationStartConfig } from '@/lib/types';
import { validateStory } from '@/lib/storyParser';
import { createPipelineRun, runPipeline, checkEnvironmentHealth } from '@/lib/pipelineOrchestrator';
import { registerPipeline } from '@/lib/activePipelines';
import { CLUSTERS } from '@/lib/clusters';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as {
      story: UserStory;
      explorationConfig: ExplorationStartConfig;
    };

    const { story, explorationConfig } = body;

    const errors = validateStory(story);
    if (errors.length) {
      return NextResponse.json({ error: errors.join('; ') }, { status: 400 });
    }

    const cluster = CLUSTERS.find((c) => c.id === explorationConfig.environmentId);
    const baseUrl = cluster?.url || explorationConfig.baseUrl || 'https://uk.staging.epcastingportal.com';

    // Health check (non-blocking — warn but don't block)
    const health = await checkEnvironmentHealth(baseUrl, explorationConfig.personaId);
    if (!health.ok) {
      console.warn('[pipeline] Health check warnings:', health.issues);
    }

    const pipelineRun = createPipelineRun(
      story,
      baseUrl,
      explorationConfig.environmentId,
      explorationConfig.personaId,
    );

    // Register BEFORE starting so all state observers see the run immediately
    registerPipeline(pipelineRun);

    // Run asynchronously in background
    runPipeline(pipelineRun, { ...explorationConfig, baseUrl }).catch((e) => {
      console.error('[pipeline] Fatal error:', e);
    });

    return NextResponse.json({ pipelineId: pipelineRun.id }, { status: 201 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
