/**
 * Spec file utilities: TypeScript validation and test data generation.
 */
import { spawnSync } from 'node:child_process';
import { workspaceRoot } from '../paths';
import { callLlm } from '../llm';
import type { UserStory } from '../types';

/** Strip markdown code fences from LLM output. */
export function stripCodeFences(code: string): string {
  return code
    .replace(/^```(?:typescript|ts)?\s*/m, '')
    .replace(/\s*```\s*$/m, '')
    .trim();
}

/**
 * Validate a generated TypeScript spec by running `tsc --noEmit`.
 * Returns an array of error lines specific to the given file (max 10).
 */
export function validateGeneratedSpec(specPath: string): string[] {
  const relativePath = specPath.replace(workspaceRoot() + '/', '');
  const result = spawnSync('npx', ['tsc', '--noEmit'], {
    cwd: workspaceRoot(),
    env: { ...process.env },
    encoding: 'utf8',
    timeout: 30_000,
  });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  return output
    .split('\n')
    .filter((l) => l.includes(relativePath) && l.includes('error TS'))
    .slice(0, 10);
}

/**
 * Generate a TypeScript test-data fixture for the given story and persona.
 * Falls back to a generic fixture when the LLM is unavailable.
 */
export async function generateTestData(story: UserStory, personaId: string): Promise<string> {
  const role = personaId.includes('artist') ? 'artist' : personaId.includes('admin') ? 'casting admin' : 'user';
  const prompt = [
    `Generate realistic test data for a Playwright test as a TypeScript object literal.`,
    `The tester is a ${role} (persona: ${personaId}).`,
    `Story: ${story.title} — ${story.iWant}.`,
    `Include: search terms, form values, names, dates — whatever fits the story.`,
    `Return ONLY a const declaration: export const testData = { ... }`,
  ].join('\n');

  const raw = await callLlm('You are a test data generator. Return only TypeScript code.', prompt).catch(() => '');
  if (!raw || raw.startsWith('(mock:')) {
    return `export const testData = { searchTerm: 'test', name: 'Test User', email: 'test@example.com' };`;
  }
  return stripCodeFences(raw);
}
