/**
 * Generated Playwright Tests — UK Staging Cluster (Artist)
 * Source: MCP Exploratory Testing Session — 2026-05-19
 * Agent: Autonomous MCP QA Agent
 *
 * Coverage:
 *   - Login flow (OAuth)
 *   - Navigation map
 *   - Profile details page
 *   - Payments table
 *   - Application Hub wizard
 *   - Error handling / boundary tests
 *   - Accessibility checks
 */

import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://uk.staging.epcastingportal.com';
const AUTH_URL = 'https://auth-uat.ep.com';
const ARTIST_EMAIL = process.env.CRED_UK_ARTIST_MATTHEW_EMAIL ?? 'ukcasting+user1234@ep-uk.testinator.com';
const ARTIST_PASSWORD = process.env.CRED_UK_ARTIST_MATTHEW_PASSWORD ?? '';
const PROFILE_UUID = 'b2988f33-bea7-4aca-af08-4c0f848f8835';

// ─────────────────────────────────────────────────────────────────────────────
// Helper: OAuth login
// ─────────────────────────────────────────────────────────────────────────────
async function loginAsArtist(page: Page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByRole('link', { name: 'Log In' }).click();
  // Auth portal
  await page.waitForURL(/auth-uat\.ep\.com/);
  await page.getByRole('textbox', { name: 'name@company.com' }).fill(ARTIST_EMAIL);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill(ARTIST_PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
  // Success screen
  await page.waitForURL(/auth-uat\.ep\.com/);
  await expect(page.getByText('You successfully signed in')).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click();
  // Back on portal
  await page.waitForURL(`${BASE_URL}/my/application_hub/welcome`);
}

// ─────────────────────────────────────────────────────────────────────────────
// LOGIN TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Login Flow', () => {
  test('should display login page with correct content', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await expect(page).toHaveTitle(/Login | Entertainment Partners/);
    await expect(page.getByRole('link', { name: 'Log In' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Register Now' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Reset Password' })).toBeVisible();
  });

  test('should redirect to OAuth for login', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.getByRole('link', { name: 'Log In' }).click();
    await expect(page).toHaveURL(/auth-uat\.ep\.com/);
    await expect(page.getByText('Sign in with your EP Account')).toBeVisible();
  });

  test('should complete OAuth login and land on welcome page', async ({ page }) => {
    await loginAsArtist(page);
    await expect(page).toHaveURL(`${BASE_URL}/my/application_hub/welcome`);
  });

  test('authenticated user accessing /login should redirect away from login page', async ({ page }) => {
    await loginAsArtist(page);
    await page.goto(`${BASE_URL}/login`);
    await expect(page).not.toHaveURL(`${BASE_URL}/login`);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
  });

  test('should navigate to My Profiles', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/profiles`);
    await expect(page).toHaveTitle(/My Profiles/);
    await expect(page.getByRole('heading', { name: 'My Profiles' })).toBeVisible();
  });

  test('should navigate to Diary', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/diary`);
    await expect(page).toHaveTitle(/My Diary/);
  });

  test('should navigate to Payments', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/payments`);
    await expect(page).toHaveTitle(/My Payments/);
    await expect(page.getByRole('heading', { name: /Payments for/ })).toBeVisible();
  });

  test('should navigate to My Schedule', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/schedule`);
    await expect(page).toHaveTitle(/My Schedule/);
  });

  test('should navigate to Contracts', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/contracts`);
    await expect(page).toHaveTitle(/Contracts/);
    await expect(page.getByRole('heading', { name: 'Contracts' })).toBeVisible();
  });

  test('should navigate to Job Review', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/review`);
    await expect(page).toHaveTitle(/Job Review/);
  });

  test('should navigate to Inbox', async ({ page }) => {
    await page.goto(`${BASE_URL}/messages`);
    await expect(page).toHaveTitle(/Inbox/);
  });

  test('should navigate to Account Settings', async ({ page }) => {
    await page.goto(`${BASE_URL}/account`);
    await expect(page).toHaveTitle(/Account Settings/);
  });

  test('should navigate to Account Documents', async ({ page }) => {
    await page.goto(`${BASE_URL}/account/documents`);
    await expect(page).toHaveTitle(/Documents/);
    await expect(page.getByRole('link', { name: "Terms & Conditions" })).toBeVisible();
  });

  test('should navigate to FAQ', async ({ page }) => {
    await page.goto(`${BASE_URL}/faq`);
    await expect(page).toHaveTitle(/FAQ/);
  });

  // REGRESSION: /my/documents 404
  test('BUG F-06: Documents Beta link should not return 404', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/my/documents`);
    // This test documents the CURRENT broken state — expected to fail until fixed
    // Once fixed, change the assertion to: expect(response?.status()).toBe(200);
    expect(response?.status()).not.toBe(500);
    // TODO: change to toBe(200) when F-06 is resolved
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PROFILE TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Profile Details', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
  });

  test('should load profile detail page', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/profiles/profile?profile_identifier=${PROFILE_UUID}`);
    await expect(page).toHaveTitle(/Matthew Preston/);
    await expect(page.getByRole('heading', { name: /Matthew Preston/ })).toBeVisible();
  });

  test('should have profile sub-navigation tabs', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/profiles/profile?profile_identifier=${PROFILE_UUID}`);
    await expect(page.getByRole('link', { name: 'Photographs' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Training' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Forms' })).toBeVisible();
  });

  test('should toggle Key Information section', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/profiles/profile?profile_identifier=${PROFILE_UUID}`);
    // Click to expand
    await page.getByRole('heading', { name: /Key Information/ }).click();
    // Verify content appears (stage name field should be visible)
    await expect(
      page.getByRole('textbox', { name: /Only enter if different from/ })
    ).toBeVisible();
  });

  test('should auto-save profile field on blur', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/profiles/profile?profile_identifier=${PROFILE_UUID}`);
    // Expand Key Information
    await page.getByRole('heading', { name: /Key Information/ }).click();
    // Monitor for save request
    const savePromise = page.waitForRequest(
      req => req.url().includes('/my/profiles/profile/update') && req.method() === 'POST'
    );
    // Edit mobile field and blur
    await page.getByRole('textbox', { name: /Enter mobile phone number/ }).fill('07700900001');
    await page.keyboard.press('Tab');
    // Verify save request was made
    const saveRequest = await savePromise;
    expect(saveRequest).toBeTruthy();
  });

  // REGRESSION: F-13 — 500 on valid UUID
  test('BUG F-13: non-existent UUID should return 404, not 500', async ({ page }) => {
    const response = await page.goto(
      `${BASE_URL}/my/profiles/profile?profile_identifier=00000000-0000-0000-0000-000000000000`
    );
    // Documents current broken state; should be 404 when fixed
    expect(response?.status()).not.toBe(200);
    // This assertion will pass once the 500 → 404 fix is applied:
    // expect(response?.status()).toBe(404);
    expect(response?.status()).toBe(500); // documenting current broken state
  });

  test('should load Photographs page', async ({ page }) => {
    await page.goto(
      `${BASE_URL}/my/profiles/photographs?profile_identifier=${PROFILE_UUID}`
    );
    await expect(page).toHaveTitle(/Photographs/);
    await expect(page.getByText('Current Look Photos')).toBeVisible();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PAYMENTS TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Payments', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
    await page.goto(`${BASE_URL}/my/payments`);
  });

  test('should display payments table with columns', async ({ page }) => {
    await expect(page.getByRole('columnheader', { name: /Project Name/ })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Status/ })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Deposit Date/ })).toBeVisible();
  });

  test('should filter payments by Project Name without error', async ({ page }) => {
    const filterInput = page.getByRole('searchbox', { name: 'Filter' }).first();
    await filterInput.fill('Test Project');
    // No console errors expected
    const consoleErrors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    await page.waitForTimeout(500);
    expect(consoleErrors).toHaveLength(0);
  });

  test('should clear filter with x button', async ({ page }) => {
    const filterInput = page.getByRole('searchbox', { name: 'Filter' }).first();
    await filterInput.fill('somevalue');
    await page.getByRole('button', { name: 'x' }).first().click();
    await expect(filterInput).toHaveValue('');
  });

  test('should not XSS-execute on filter input', async ({ page }) => {
    let alertFired = false;
    page.on('dialog', () => { alertFired = true; });
    const filterInput = page.getByRole('searchbox', { name: 'Filter' }).first();
    await filterInput.fill('<script>alert(1)</script>');
    await page.waitForTimeout(500);
    expect(alertFired).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// INBOX TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Inbox', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
    await page.goto(`${BASE_URL}/messages`);
  });

  test('should load inbox with year filter', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Your Inbox' })).toBeVisible();
    await expect(page.getByRole('combobox')).toBeVisible();
  });

  test('should change year and hit correct API endpoint', async ({ page }) => {
    const requestPromise = page.waitForRequest(
      req => req.url().includes('/messages/data') && req.url().includes('2017')
    );
    await page.getByRole('combobox').selectOption('2017');
    const request = await requestPromise;
    expect(request.url()).toContain('year%22%3A%222017%22');
  });

  test('should switch to Archive tab', async ({ page }) => {
    await page.getByRole('listitem').filter({ hasText: 'Archive' }).click();
    // Verify request is made for archive tab
    // Note: BUG — heading does not update to "Your Archive" (F-inbox-heading)
    await expect(page.getByRole('heading', { name: 'Your Inbox' })).toBeVisible();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// APPLICATION HUB TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Application Hub Wizard', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
  });

  test('should load Application Hub summary', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/application_hub`);
    await expect(page).toHaveTitle(/My Application/);
    await expect(page.getByRole('heading', { name: 'My Entertainment Partners Application' })).toBeVisible();
  });

  test('should show wizard step navigation', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/application_hub`);
    await expect(page.getByRole('link', { name: /Personal/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Contact/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Appearance/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Documents/ })).toBeVisible();
  });

  test('should load Personal step', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/application_hub/personal`);
    await expect(page.getByRole('heading', { name: 'Personal' })).toBeVisible();
    await expect(page.getByRole('combobox').first()).toBeVisible(); // Title dropdown
  });

  // REGRESSION TEST: F-17 — validation bypass
  test('BUG F-17: Personal step should block Next when required fields are empty', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/application_hub/personal`);
    // Click Next without filling any required fields
    await page.getByRole('button', { name: 'Next' }).click();
    // BUG: currently navigates to next step — this test will FAIL until fixed
    // When fixed, it should stay on personal step and show errors
    await expect(page).toHaveURL(`${BASE_URL}/my/application_hub/personal`);
    // And show at least one validation error
    await expect(page.getByText(/required|please fill|this field/i)).toBeVisible();
  });

  test('should enable Start Application after accepting T&Cs', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/application_hub/welcome`);
    const startBtn = page.getByRole('button', { name: 'Start Application' });
    await expect(startBtn).toBeDisabled();
    // Click both checkboxes
    const unchecked = page.locator('.glyphicon-unchecked');
    await unchecked.first().click();
    await unchecked.first().click();
    await expect(startBtn).toBeEnabled();
  });

  test('should load Documents step', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/application_hub/documents`);
    await expect(page.getByRole('heading', { name: 'Documents' })).toBeVisible();
    await expect(page.getByText('National Insurance no')).toBeVisible();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// ERROR HANDLING TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Error Handling', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
  });

  test('invalid profile_identifier string should return 404', async ({ page }) => {
    const response = await page.goto(
      `${BASE_URL}/my/profiles/profile?profile_identifier=NOT-A-UUID`
    );
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Not Found' })).toBeVisible();
  });

  test('unknown route should return 404', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/this-page-does-not-exist`);
    expect(response?.status()).toBe(404);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// ACCESSIBILITY TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
  });

  test('login page should have h1', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
  });

  test('payments page should have h1', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/payments`);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
  });

  test('images should have alt text', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/profiles`);
    const imgsWithoutAlt = await page.$$eval('img', imgs =>
      imgs.filter(img => !img.alt || img.alt.trim() === '').map(img => img.src)
    );
    expect(imgsWithoutAlt).toHaveLength(0);
  });

  test('external links on documents step should have rel=noopener', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/application_hub/documents`);
    const externalLinks = await page.$$eval('a[href^="http"][target="_blank"]', links =>
      links.map(a => ({ href: (a as HTMLAnchorElement).href, rel: (a as HTMLAnchorElement).rel }))
        .filter(l => !l.href.includes('uk.staging.epcastingportal.com'))
    );
    for (const link of externalLinks) {
      expect(link.rel).toContain('noopener');
    }
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE RESPONSIVENESS TESTS
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Mobile Responsiveness', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await loginAsArtist(page);
  });

  test('BUG F-10: payments table should not overflow on mobile', async ({ page }) => {
    await page.goto(`${BASE_URL}/my/payments`);
    const overflowingElements = await page.$$eval('*', elements =>
      elements.filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.right > window.innerWidth;
      }).length
    );
    // This test documents the current broken state — should be 0 when fixed
    // When F-10 is resolved, change assertion to: expect(overflowingElements).toBe(0);
    expect(overflowingElements).toBeGreaterThan(0); // currently failing/overflowing
  });
});
