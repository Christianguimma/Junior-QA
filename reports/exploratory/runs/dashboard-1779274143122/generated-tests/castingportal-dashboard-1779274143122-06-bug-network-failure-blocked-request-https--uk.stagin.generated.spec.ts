import { test, expect } from '@playwright/test';

test("Reproduce bug: Blocked network request detected", async ({ page }) => {
  // Verified interaction history: navigate to https://uk.staging.epcastingportal.com/my/profiles -> navigate to https://uk.staging.epcastingportal.com/my/profiles#
  test.info().annotations.push({ type: 'source exploratory session', description: "castingportal-dashboard-1779274143122-1779274310164" }, { type: 'generated timestamp', description: "2026-05-20T10:51:53.967Z" }, { type: 'flow category', description: "reproduced-bug" }, { type: 'confidence', description: "high" });
  const failedNetworkRequests: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 400) failedNetworkRequests.push(`${response.request().method()} ${response.url()} ${response.status()}`);
  });
  page.on('requestfailed', (request) => failedNetworkRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText || 'failed'}`));
  await page.goto("https://uk.staging.epcastingportal.com/my/profiles", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://uk.staging.epcastingportal.com/my/profiles");
  await expect(page).toHaveTitle("My Profiles | Entertainment Partners");
  await expect(page.getByText(/1 new console errors\./i).first()).toBeVisible();
  await page.goto("https://uk.staging.epcastingportal.com/my/profiles#", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://uk.staging.epcastingportal.com/my/profiles#");
  await expect(page.getByText(/My Profiles \| Entertainment Partners -> My Profiles \| Entertainment Partners/i).first()).toBeVisible();
  expect(failedNetworkRequests.some((request) => request.includes("/5027fa0a46f0665d1a254e14b7920913/js/views_shared_portals_my_message_inbox_index_ts-views_shared_portals_my_message_inbox_MessageI-9ec1d4.css"))).toBeTruthy();
});
