import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { appendPipelineStepLog, flushPipelineStepLogs, notifyPipelineUpdate, updatePipeline } from '../../activePipelines';
import { workspaceRoot } from '../../paths';
import { callLlm } from '../../llm';
import { buildHealerPrompt } from '../../storyParser';
import { resolveCredentials } from '../../credentials/resolver';
import { fetchPageContext } from '../browserSnapshot';

export async function stepHeal(
  pipelineId: string,
  failures: Array<{ file: string; output: string }>,
  personaId: string,
  baseUrl: string,
): Promise<number> {
  if (!failures.length) return 0;

  appendPipelineStepLog(pipelineId, 'heal', `[HEAL] ${failures.length} test(s) to heal (up to 3 attempts each)…`);
  notifyPipelineUpdate(pipelineId);

  const creds = await resolveCredentials(personaId);
  const childEnv: NodeJS.ProcessEnv = { ...process.env };
  if (creds) {
    childEnv['TEST_EMAIL']    = creds.email;
    childEnv['TEST_PASSWORD'] = creds.password;
  }

  let healed = 0;

  for (const { file, output: failOutput } of failures) {
    const fileName = file.split('/').pop() ?? file;
    let currentCode = await readFile(file, 'utf8').catch(() => '');
    if (!currentCode) continue;

    let wasHealed = false;

    for (let attempt = 1; attempt <= 3; attempt++) {
      appendPipelineStepLog(pipelineId, 'heal', `[HEAL] Attempt ${attempt}/3 for ${fileName}…`);
      notifyPipelineUpdate(pipelineId);

      // From attempt 2 onwards include a fresh page snapshot for more context
      const snapshot = attempt > 1 ? await fetchPageContext(baseUrl).catch(() => '') : '';

      const fixedRaw = await callLlm(
        buildHealerPrompt(currentCode, failOutput, snapshot),
        `Fix the failing test. Attempt ${attempt} of 3.`,
      ).catch(() => '');

      if (!fixedRaw || fixedRaw.startsWith('(mock:')) break;

      const cleaned = fixedRaw
        .replace(/^```(?:typescript|ts)?\s*/m, '')
        .replace(/\s*```\s*$/m, '')
        .trim();

      if (!cleaned || cleaned === currentCode) {
        appendPipelineStepLog(pipelineId, 'heal', `[HEAL] No change from LLM on attempt ${attempt}`);
        break;
      }

      await writeFile(file, cleaned, 'utf8');
      currentCode = cleaned;

      // Re-run to verify the fix
      const verify = spawnSync('npx', ['playwright', 'test', file, '--reporter=line'], {
        cwd: workspaceRoot(),
        env: childEnv,
        encoding: 'utf8',
        timeout: 60_000,
      });

      if (verify.status === 0) {
        healed++;
        wasHealed = true;
        appendPipelineStepLog(pipelineId, 'heal', `[HEAL] ✓ ${fileName} passes (healed on attempt ${attempt})`);
        flushPipelineStepLogs(pipelineId);
        notifyPipelineUpdate(pipelineId);
        break;
      }

      const firstFailLine =
        `${verify.stdout ?? ''}${verify.stderr ?? ''}`.split('\n')
          .find((l) => l.includes('×') || l.includes('Error:')) ?? '';
      appendPipelineStepLog(pipelineId, 'heal', `[HEAL] ✗ Still failing (attempt ${attempt}): ${firstFailLine.trim()}`);
      notifyPipelineUpdate(pipelineId);
    }

    if (!wasHealed) {
      // Mark the test as skipped rather than leaving it broken
      appendPipelineStepLog(pipelineId, 'heal', `[HEAL] Marking ${fileName} as test.fixme() after 3 failed attempts`);
      await writeFile(file, currentCode.replace(/(\btest\()/, 'test.fixme('), 'utf8').catch(() => {});
      notifyPipelineUpdate(pipelineId);
    }
  }

  updatePipeline(pipelineId, { healedCount: healed });
  flushPipelineStepLogs(pipelineId);

  return healed;
}
