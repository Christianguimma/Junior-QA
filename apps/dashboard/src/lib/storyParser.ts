import type { UserStory, AcceptanceCriterion } from './types';

/**
 * Build a rich LLM goal directive from a structured user story.
 * This is what gets passed to the exploratory harness as the "goal".
 */
export function buildStoryDirective(story: UserStory): string {
  const ac = story.acceptanceCriteria
    .map((c, i) => `  ${i + 1}. ${c.text}`)
    .join('\n');

  return [
    `# Test objective: ${story.title}`,
    '',
    `User story: As ${story.asA}, I want ${story.iWant}, so that ${story.soThat}.`,
    '',
    'Acceptance criteria to verify:',
    ac,
    '',
    'Instructions:',
    '- Log in if credentials are available before starting.',
    '- Navigate through the application and verify each acceptance criterion above.',
    '- Screenshot any criterion that passes or fails.',
    '- Report a finding for every criterion that cannot be confirmed.',
    '- Do not perform destructive or irreversible actions.',
  ].join('\n');
}

/**
 * Build the system prompt for the LLM test-plan step.
 * The LLM should return a structured markdown test plan.
 */
export function buildPlannerPrompt(story: UserStory, pageContext: string): string {
  const ac = story.acceptanceCriteria.map((c, i) => `${i + 1}. ${c.text}`).join('\n');

  return [
    'You are an expert QA test planner. Given a user story and live page context, generate a structured, executable test plan.',
    '',
    '## User story',
    `As ${story.asA}, I want ${story.iWant}, so that ${story.soThat}.`,
    '',
    '## Acceptance criteria',
    ac,
    '',
    '## Current page context',
    pageContext,
    '',
    '## Output format',
    'Return a markdown test plan with this exact structure:',
    '',
    '# Test Plan: <title>',
    '',
    '## Seed',
    'Start URL: <url>',
    '',
    '## Scenarios',
    '',
    '### <N>. <Scenario title>',
    '**Acceptance criterion:** <which AC this covers>',
    '**Steps:**',
    '1. <step>',
    '2. <step>',
    '**Expected result:** <what success looks like>',
    '',
    'Cover every acceptance criterion with at least one scenario.',
    'Include happy path, negative path, and boundary conditions.',
    'Keep steps concrete and actionable.',
  ].join('\n');
}

/**
 * Build the system prompt for the LLM test-generation step.
 * Given a test plan + recorded action log → produce a Playwright spec.
 */
export function buildGeneratorPrompt(
  story: UserStory,
  testPlan: string,
  sessionActions: string,
  baseUrl: string,
): string {
  const ac = story.acceptanceCriteria.map((c, i) => `${i + 1}. ${c.text}`).join('\n');

  return [
    'You are a Playwright test generator. Generate production-quality TypeScript Playwright tests.',
    '',
    '## User story',
    `As ${story.asA}, I want ${story.iWant}, so that ${story.soThat}.`,
    '',
    '## Acceptance criteria',
    ac,
    '',
    '## Test plan',
    testPlan,
    '',
    '## Recorded exploration actions',
    sessionActions,
    '',
    '## Requirements',
    `- Base URL: ${baseUrl}`,
    '- Use @playwright/test with TypeScript',
    '- Use page.getByRole(), page.getByLabel(), page.getByText() — prefer accessibility-first selectors',
    '- Each acceptance criterion must have at least one test',
    '- Group tests under test.describe() matching the user story title',
    '- Include a comment above each test referencing which AC it covers',
    '- Use expect() assertions that directly verify the AC',
    '- Do not hardcode credentials — read from process.env.TEST_EMAIL and process.env.TEST_PASSWORD',
    '- Add await page.waitForLoadState() after navigations',
    '- Keep tests independent — no shared state between tests',
    '',
    '## Output',
    'Return ONLY the TypeScript source code of a single .spec.ts file. No markdown fences. No explanation.',
  ].join('\n');
}

/**
 * Build the prompt for healing a single failing test.
 */
export function buildHealerPrompt(
  testCode: string,
  failureOutput: string,
  pageSnapshot: string,
): string {
  return [
    'You are a Playwright test healer. Fix the failing test below.',
    '',
    '## Failing test code',
    '```typescript',
    testCode,
    '```',
    '',
    '## Test failure output',
    '```',
    failureOutput.slice(0, 3000),
    '```',
    '',
    '## Current page snapshot',
    pageSnapshot.slice(0, 2000),
    '',
    '## Instructions',
    '- Identify the root cause of the failure (selector change, timing, assertion mismatch)',
    '- Fix the minimum code necessary to make the test pass',
    '- Prefer getByRole / getByLabel / getByText over CSS selectors',
    '- If the failure is a timing issue, add a waitFor or waitForLoadState',
    '- If a feature is genuinely broken and not a test issue, mark the step with test.fixme() and add a comment',
    '',
    '## Output',
    'Return ONLY the fixed TypeScript source code. No markdown fences. No explanation.',
  ].join('\n');
}

/** Generate a stable ID for a user story */
export function storyId(story: UserStory): string {
  return story.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
}

/** Create a blank story template */
export function emptyStory(): UserStory {
  return {
    title: '',
    asA: '',
    iWant: '',
    soThat: '',
    acceptanceCriteria: [{ id: crypto.randomUUID(), text: '' }],
  };
}

/** Add a new blank AC to a story */
export function addCriterion(story: UserStory): UserStory {
  return {
    ...story,
    acceptanceCriteria: [
      ...story.acceptanceCriteria,
      { id: crypto.randomUUID(), text: '' } as AcceptanceCriterion,
    ],
  };
}

/** Validate that a story is complete enough to run */
export function validateStory(story: Partial<UserStory> | undefined | null): string[] {
  if (!story) return ['Story payload is required'];
  const errors: string[] = [];
  if (!story.title?.trim())  errors.push('Title is required');
  if (!story.asA?.trim())    errors.push('"As a…" is required');
  if (!story.iWant?.trim())  errors.push('"I want…" is required');
  if (!story.soThat?.trim()) errors.push('"So that…" is required');
  const filledAC = (story.acceptanceCriteria ?? []).filter((c) => c.text?.trim());
  if (!filledAC.length)      errors.push('At least one acceptance criterion is required');
  return errors;
}
