import { test, expect } from '@playwright/test';

test("Reproduce bug: Functional risk detected during exploration", async ({ page }) => {
  // Verified interaction history: navigate to https://uk.staging.epcastingportal.com/my/profiles
  test.info().annotations.push({ type: 'source exploratory session', description: "castingportal-uk-staging-artist-live-1779295115077-1779295258612" }, { type: 'generated timestamp', description: "2026-05-20T16:41:31.181Z" }, { type: 'flow category', description: "reproduced-bug" }, { type: 'confidence', description: "high" });
  await page.goto("https://uk.staging.epcastingportal.com/my/profiles", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://uk.staging.epcastingportal.com/my/profiles");
  await expect(page).toHaveTitle("My Profiles | Entertainment Partners");
  await expect(page.getByText(/1 new console errors\./i).first()).toBeVisible();
  await expect(page.getByText(/Console errors, page errors, or inert navigation were observed on this route\./i).first()).toBeVisible();
});
