import { test, expect } from '@playwright/test';

test("navigation path regression to My Profiles | Entertainment Partners", async ({ page }) => {
  // Verified interaction history: navigate to https://uk.staging.epcastingportal.com/my/profiles# -> navigate to https://uk.staging.epcastingportal.com/my/profiles/dashboard
  test.info().annotations.push({ type: 'source exploratory session', description: "castingportal-uk-staging-artist-live-1779295115077-1779295258612" }, { type: 'generated timestamp', description: "2026-05-20T16:41:31.177Z" }, { type: 'flow category', description: "navigation-path" }, { type: 'confidence', description: "high" });
  await page.goto("https://uk.staging.epcastingportal.com/my/profiles#", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://uk.staging.epcastingportal.com/my/profiles#");
  await page.goto("https://uk.staging.epcastingportal.com/my/profiles/dashboard", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://uk.staging.epcastingportal.com/my/profiles");
});
