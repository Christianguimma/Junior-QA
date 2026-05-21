/**
 * Webhook delivery for pipeline completion events.
 * Configure WEBHOOK_URL in .env.local to receive notifications in Slack,
 * Discord, Teams, or any custom HTTP endpoint.
 */
import { readEnv } from '../env/envService';
import type { PipelineRun } from '../types';

export async function sendWebhook(run: PipelineRun): Promise<void> {
  const env = await readEnv();
  const url = env['WEBHOOK_URL'];
  if (!url) return;

  const dashboardUrl = env['DASHBOARD_PUBLIC_URL'] || 'http://localhost:3100';

  const payload = {
    pipelineId:  run.id,
    storyTitle:  run.story.title,
    status:      run.status,
    environment: run.environmentId,
    persona:     run.personaId,
    specFiles:   run.specFiles,
    healedCount: run.healedCount,
    sessionId:   run.sessionId,
    duration: run.endedAt
      ? Math.round((new Date(run.endedAt).getTime() - new Date(run.createdAt).getTime()) / 1000)
      : null,
    failedStep:   run.steps.find((s) => s.status === 'failed')?.label ?? null,
    dashboardUrl: `${dashboardUrl}/pipeline/${run.id}`,
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.warn(`[webhook] Delivery failed: HTTP ${res.status}`);
    }
  } catch (e) {
    console.warn('[webhook] Delivery error:', e instanceof Error ? e.message : e);
  }
}
