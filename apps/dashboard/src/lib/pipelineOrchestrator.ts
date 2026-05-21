/**
 * Public API barrel for the pipeline subsystem.
 *
 * All implementation has been extracted into focused modules under lib/pipeline/:
 *   - lib/pipeline/orchestrator.ts   — state-machine coordinator
 *   - lib/pipeline/factory.ts        — PipelineRun creation
 *   - lib/pipeline/health.ts         — pre-flight environment check
 *   - lib/pipeline/webhook.ts        — completion notifications
 *   - lib/pipeline/browserSnapshot.ts — page context capture
 *   - lib/pipeline/specUtils.ts      — TS validation + test data
 *   - lib/pipeline/steps/planStep.ts
 *   - lib/pipeline/steps/exploreStep.ts
 *   - lib/pipeline/steps/generateStep.ts
 *   - lib/pipeline/steps/executeStep.ts
 *   - lib/pipeline/steps/healStep.ts
 *
 * Importing from this file continues to work for backward compatibility.
 */

export { runPipeline, retryPipelineFromStep } from './pipeline/orchestrator';
export { createPipelineRun }                  from './pipeline/factory';
export { checkEnvironmentHealth }             from './pipeline/health';
export { sendWebhook }                        from './pipeline/webhook';
export { fetchPageContext, getBrowserSnapshot } from './pipeline/browserSnapshot';
