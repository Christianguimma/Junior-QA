import { test, expect } from '@playwright/test';

test("Reproduce bug: Blocked network request detected", async ({ page }) => {
  // Verified interaction history: navigate to https://us.staging.epcastingportal.com/my/profiles -> navigate to https://us.staging.epcastingportal.com/my/profiles/dashboard
  test.info().annotations.push({ type: 'source exploratory session', description: "castingportal-dashboard-1779280593937-1779280748159" }, { type: 'generated timestamp', description: "2026-05-20T12:39:10.998Z" }, { type: 'flow category', description: "reproduced-bug" }, { type: 'confidence', description: "high" });
  const failedNetworkRequests: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 400) failedNetworkRequests.push(`${response.request().method()} ${response.url()} ${response.status()}`);
  });
  page.on('requestfailed', (request) => failedNetworkRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText || 'failed'}`));
  await page.goto("https://us.staging.epcastingportal.com/my/profiles", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://us.staging.epcastingportal.com/my/profiles");
  await expect(page).toHaveTitle("My Profiles | Entertainment Partners");
  await expect(page.getByText(/No success-like message detected\./i).first()).toBeVisible();
  await expect(page.getByText(/Dashboard Profiles Diary My Schedule Contracts Job Review FAQ Inbox Amy Atmecs/i).first()).toBeVisible();
  await page.goto("https://us.staging.epcastingportal.com/my/profiles/dashboard", { waitUntil: "domcontentloaded" });
  await expect(page.getByText(/https://us\.staging\.epcastingportal\.com/my/profiles -> https://us\.staging\.epcastingportal\.com/my/profiles/i).first()).toBeVisible();
  expect(failedNetworkRequests.some((request) => request.includes("/ce42bc3d1ad3b31eb7a24801eed3fc21/js/lib_doNothing_ts-lib_modal_tsx-views_profile_index_js-node_modules_scriptjs_dist_script_js.css"))).toBeTruthy();
});
