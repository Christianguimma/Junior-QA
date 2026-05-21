/**
 * Generated from MCP-enabled Playwright exploratory session on 2026-05-20.
 *
 * Persona: uk_artist_matthew
 * Cluster: UK staging
 * Source evidence:
 *   ai_agent/reports/exploratory/runs/uk-staging-artist-live-1779295115077
 *
 * These tests avoid destructive actions. Promote into the main suite after
 * wiring the shared auth fixture, if preferred.
 */

import { expect, test, type Page } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local', override: false });
dotenv.config({ path: '../.env.local', override: false });

const BASE_URL = 'https://uk.staging.epcastingportal.com';
const EMAIL = process.env.CRED_UK_ARTIST_MATTHEW_EMAIL ?? 'ukcasting+user1234@ep-uk.testinator.com';
const PASSWORD = process.env.CRED_UK_ARTIST_MATTHEW_PASSWORD ?? '';

async function loginAsUkArtist(page: Page) {
  if (!PASSWORD) {
    throw new Error('Set CRED_UK_ARTIST_MATTHEW_PASSWORD before running this generated spec.');
  }

  await page.goto(`${BASE_URL}/login`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: /^Log In$/ }).click();
  await page.getByRole('textbox', { name: 'name@company.com' }).fill(EMAIL);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page).toHaveURL(`${BASE_URL}/my/application_hub`);
}

test.describe('UK staging artist exploratory regressions', () => {
  test('artist can authenticate and reach the application hub', async ({ page }) => {
    await loginAsUkArtist(page);
    await expect(page).toHaveTitle('My Application | Entertainment Partners');
  });

  test('primary artist sections render expected page titles', async ({ page }) => {
    await loginAsUkArtist(page);

    const sections = [
      ['/my/diary', 'My Diary | Entertainment Partners'],
      ['/my/payments', 'My Payments | Entertainment Partners'],
      ['/my/schedule', 'My Schedule | Entertainment Partners'],
      ['/my/contracts', 'Contracts | Entertainment Partners'],
      ['/messages', 'Inbox | Entertainment Partners'],
    ] as const;

    for (const [path, title] of sections) {
      await page.goto(`${BASE_URL}${path}`, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(`${BASE_URL}${path}`);
      await expect(page).toHaveTitle(title);
    }
  });

  test('dashboard route intentionally resolves to profiles page', async ({ page }) => {
    await loginAsUkArtist(page);
    await page.goto(`${BASE_URL}/my/profiles/dashboard`, { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(`${BASE_URL}/my/profiles`);
    await expect(page).toHaveTitle('My Profiles | Entertainment Partners');
    await expect(page.getByText('Matthew Preston')).toBeVisible();
  });

  test('inbox exposes year filter and message table without destructive actions', async ({ page }) => {
    await loginAsUkArtist(page);
    await page.goto(`${BASE_URL}/messages`, { waitUntil: 'domcontentloaded' });

    await expect(page.getByRole('combobox').first()).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'From' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Subject' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Received' })).toBeVisible();
  });

  test('profile and inbox pages should not fail loading chunk CSS assets', async ({ page }) => {
    await loginAsUkArtist(page);
    const failedRequests: string[] = [];
    page.on('requestfailed', (request) => {
      const url = request.url();
      if (url.includes('js.epcastingportal.com') && url.endsWith('.css')) {
        failedRequests.push(`${request.method()} ${url} ${request.failure()?.errorText ?? 'failed'}`);
      }
    });

    await page.goto(`${BASE_URL}/messages`, { waitUntil: 'networkidle' });
    await page.goto(`${BASE_URL}/my/profiles`, { waitUntil: 'networkidle' });

    expect(failedRequests, failedRequests.join('\n')).toEqual([]);
  });

  test('inbox controls have accessible names', async ({ page }) => {
    await loginAsUkArtist(page);
    await page.goto(`${BASE_URL}/messages`, { waitUntil: 'domcontentloaded' });

    const unnamedInputs = await page.locator('input:not([type="hidden"])').evaluateAll((inputs) =>
      inputs.filter((input) => {
        const id = input.getAttribute('id');
        const hasExplicitLabel = id ? Boolean(document.querySelector(`label[for="${CSS.escape(id)}"]`)) : false;
        return !hasExplicitLabel
          && !input.getAttribute('aria-label')
          && !input.getAttribute('aria-labelledby')
          && !input.getAttribute('title')
          && !input.getAttribute('placeholder');
      }).length,
    );

    const unnamedSelects = await page.locator('select').evaluateAll((selects) =>
      selects.filter((select) => {
        const id = select.getAttribute('id');
        const hasExplicitLabel = id ? Boolean(document.querySelector(`label[for="${CSS.escape(id)}"]`)) : false;
        return !hasExplicitLabel
          && !select.getAttribute('aria-label')
          && !select.getAttribute('aria-labelledby')
          && !select.getAttribute('title');
      }).length,
    );

    expect(unnamedInputs + unnamedSelects).toBe(0);
  });
});
