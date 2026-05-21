import { test, expect } from '@playwright/test';

test("Reproduce bug: New console error after action", async ({ page }) => {
  // Verified interaction history: navigate to https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47
  test.info().annotations.push({ type: 'source exploratory session', description: "castingportal-castingportal-1779285466299-1779285473011" }, { type: 'generated timestamp', description: "2026-05-20T13:58:05.438Z" }, { type: 'flow category', description: "reproduced-bug" }, { type: 'confidence', description: "high" });
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  await page.goto("https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fcan-uat-maple.ca.uat.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D47");
  await expect(page).toHaveTitle("Sign On");
  await expect(page.getByText(/2 new console errors\./i).first()).toBeVisible();
  await expect(page.getByText(/Help © 2025 Entertainment Partners\./i).first()).toBeVisible();
  expect(consoleErrors.some((message) => message.includes("Failed to load resource: the server responded with a status of 403 ()"))).toBeTruthy();
});
