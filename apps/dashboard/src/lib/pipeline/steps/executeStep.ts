import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { appendPipelineStepLog, flushPipelineStepLogs, notifyPipelineUpdate } from '../../activePipelines';
import { workspaceRoot } from '../../paths';
import { resolveCredentials } from '../../credentials/resolver';

export interface ExecuteResult {
  passed: boolean;
  output: string;
  failures: Array<{ file: string; output: string }>;
}

export async function stepExecute(
  pipelineId: string,
  specFiles: string[],
  personaId: string,
  outputDir: string,
): Promise<ExecuteResult> {
  appendPipelineStepLog(pipelineId, 'execute', '[EXECUTE] Running generated tests…');
  notifyPipelineUpdate(pipelineId);

  // Inject persona credentials into the subprocess environment
  const creds = await resolveCredentials(personaId);
  const childEnv: NodeJS.ProcessEnv = { ...process.env };
  if (creds) {
    childEnv['TEST_EMAIL']    = creds.email;
    childEnv['TEST_PASSWORD'] = creds.password;
    appendPipelineStepLog(pipelineId, 'execute', `[EXECUTE] Credentials injected for persona: ${personaId}`);
  } else {
    appendPipelineStepLog(pipelineId, 'execute', `[EXECUTE] ⚠ No credentials for "${personaId}" — tests may fail on auth`);
  }
  notifyPipelineUpdate(pipelineId);

  await mkdir(join(outputDir, 'traces'), { recursive: true });

  const result = spawnSync(
    'npx',
    [
      'playwright', 'test', ...specFiles,
      '--reporter=line',
      '--trace', 'on',
      '--output', join(outputDir, 'test-results'),
    ],
    {
      cwd: workspaceRoot(),
      env: { ...childEnv, PLAYWRIGHT_HTML_REPORT: join(outputDir, 'playwright-report') },
      encoding: 'utf8',
      timeout: 180_000,
    },
  );

  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  const passed = result.status === 0;

  // Collect failed files
  const failures: Array<{ file: string; output: string }> = [];
  if (!passed) {
    for (const file of specFiles) {
      if (/FAILED|×|failed/i.test(output)) {
        failures.push({ file, output });
      }
    }
  }

  // Stream output lines to the pipeline log
  const lines = output.split('\n');
  for (const line of lines.slice(0, 60)) {
    appendPipelineStepLog(pipelineId, 'execute', line);
  }
  if (lines.length > 60) {
    appendPipelineStepLog(pipelineId, 'execute', `… (${lines.length - 60} more lines)`);
  }
  appendPipelineStepLog(pipelineId, 'execute', `[EXECUTE] Trace files → ${join(outputDir, 'test-results')}`);

  flushPipelineStepLogs(pipelineId);
  notifyPipelineUpdate(pipelineId);

  return { passed, output, failures };
}
