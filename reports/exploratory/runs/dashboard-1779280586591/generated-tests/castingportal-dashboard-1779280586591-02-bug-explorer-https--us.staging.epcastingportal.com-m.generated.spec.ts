import { test, expect } from '@playwright/test';

test("Reproduce bug: Functional risk detected during exploration", async ({ page }) => {
  // Verified interaction history: navigate to https://us.staging.epcastingportal.com/my/profiles -> navigate to https://us.staging.epcastingportal.com/my/profiles/dashboard
  test.info().annotations.push({ type: 'source exploratory session', description: "castingportal-dashboard-1779280586591-1779280715453" }, { type: 'generated timestamp', description: "2026-05-20T12:38:38.195Z" }, { type: 'flow category', description: "reproduced-bug" }, { type: 'confidence', description: "high" });
  await page.goto("https://us.staging.epcastingportal.com/my/profiles", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://us.staging.epcastingportal.com/my/profiles");
  await expect(page).toHaveTitle("My Profiles | Entertainment Partners");
  await expect(page.getByText(/No success-like message detected\./i).first()).toBeVisible();
  await expect(page.getByText(/Dashboard Profiles Diary My Schedule Contracts Job Review FAQ Inbox Amy Atmecs/i).first()).toBeVisible();
  await page.goto("https://us.staging.epcastingportal.com/my/profiles/dashboard", { waitUntil: "domcontentloaded" });
  await expect(page.getByText(/https://us\.staging\.epcastingportal\.com/my/profiles -> https://us\.staging\.epcastingportal\.com/my/profiles/i).first()).toBeVisible();
  await expect(page.getByText(/Console errors, page errors, or inert navigation were observed on this route\./i).first()).toBeVisible();
});
