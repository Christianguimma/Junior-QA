import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { appendPipelineStepLog, flushPipelineStepLogs, notifyPipelineUpdate, updatePipeline } from '../../activePipelines';
import { workspaceRoot, defaultSettings } from '../../paths';
import { callLlm } from '../../llm';
import { buildGeneratorPrompt, storyId } from '../../storyParser';
import { validateGeneratedSpec, generateTestData, stripCodeFences } from '../specUtils';
import type { UserStory } from '../../types';

export async function stepGenerate(
  pipelineId: string,
  story: UserStory,
  testPlan: string,
  sessionId: string,
  baseUrl: string,
): Promise<{ specPath: string; specContent: string }> {
  appendPipelineStepLog(pipelineId, 'generate', '[GENERATE] Reading exploration session memory…');
  notifyPipelineUpdate(pipelineId);

  // Try to read session memory from the exploration run
  const settings = defaultSettings();
  let sessionActions = '';
  const candidateDirs = [
    join(settings.reportsDirectory, 'runs', sessionId),
    join(workspaceRoot(), 'reports', 'exploratory', 'runs', sessionId),
  ];
  for (const dir of candidateDirs) {
    try {
      const mem = JSON.parse(await readFile(join(dir, 'session-memory.json'), 'utf8')) as Record<string, unknown>;
      sessionActions = JSON.stringify(mem, null, 2).slice(0, 6000);
      break;
    } catch { /* try next */ }
  }
  if (!sessionActions) {
    sessionActions = '(session memory not available — generating tests from test plan only)';
  }

  appendPipelineStepLog(pipelineId, 'generate', '[GENERATE] Calling LLM to write Playwright spec…');
  notifyPipelineUpdate(pipelineId);

  const raw = await callLlm(
    buildGeneratorPrompt(story, testPlan, sessionActions, baseUrl),
    'Generate the Playwright test spec now. Return ONLY TypeScript code, no explanations.',
  );
  let specContent = stripCodeFences(raw);

  // Write test data fixture
  const testDataCode = await generateTestData(story, '').catch(() => '');
  if (testDataCode) {
    const fixtureDir = join(workspaceRoot(), 'tests', 'generated', 'fixtures');
    await mkdir(fixtureDir, { recursive: true });
    await writeFile(join(fixtureDir, `${storyId(story)}.ts`), testDataCode, 'utf8');
  }

  // Versioned filename prevents silent overwrites
  const ts = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 15);
  const specPath = join(workspaceRoot(), 'tests', 'generated', `${storyId(story)}-${ts}.spec.ts`);
  await mkdir(join(workspaceRoot(), 'tests', 'generated'), { recursive: true });
  await writeFile(specPath, specContent, 'utf8');

  // TypeScript validation with auto-fix attempt
  appendPipelineStepLog(pipelineId, 'generate', '[GENERATE] Validating TypeScript…');
  notifyPipelineUpdate(pipelineId);

  const tsErrors = validateGeneratedSpec(specPath);
  if (tsErrors.length) {
    appendPipelineStepLog(pipelineId, 'generate', `[GENERATE] ⚠ ${tsErrors.length} TypeScript issue(s) — asking LLM to fix…`);
    const fixedRaw = await callLlm(
      'You are a TypeScript expert. Fix the errors and return ONLY the corrected code.',
      `Fix these TypeScript errors:\n${tsErrors.join('\n')}\n\nOriginal code:\n${specContent}`,
    );
    const fixedContent = stripCodeFences(fixedRaw);
    if (fixedContent && !fixedContent.startsWith('(mock:')) {
      await writeFile(specPath, fixedContent, 'utf8');
      specContent = fixedContent;
      appendPipelineStepLog(pipelineId, 'generate', '[GENERATE] ✓ TypeScript errors auto-fixed');
    }
  } else {
    appendPipelineStepLog(pipelineId, 'generate', '[GENERATE] ✓ TypeScript validation passed');
  }

  updatePipeline(pipelineId, { specFiles: [specPath], specContent });
  appendPipelineStepLog(pipelineId, 'generate', `[GENERATE] Spec written → ${specPath}`);
  flushPipelineStepLogs(pipelineId);
  notifyPipelineUpdate(pipelineId);

  return { specPath, specContent };
}
