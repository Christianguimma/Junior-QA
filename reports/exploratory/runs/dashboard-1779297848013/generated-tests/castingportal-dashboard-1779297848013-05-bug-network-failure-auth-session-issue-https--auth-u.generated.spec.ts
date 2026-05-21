import { test, expect } from '@playwright/test';

test("Reproduce bug: Authentication or session issue detected", async ({ page }) => {
  // Verified interaction history: navigate to https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary
  test.info().annotations.push({ type: 'source exploratory session', description: "castingportal-dashboard-1779297848013-1779298022720" }, { type: 'generated timestamp', description: "2026-05-20T17:28:00.906Z" }, { type: 'flow category', description: "reproduced-bug" }, { type: 'confidence', description: "high" });
  const failedNetworkRequests: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 400) failedNetworkRequests.push(`${response.request().method()} ${response.url()} ${response.status()}`);
  });
  page.on('requestfailed', (request) => failedNetworkRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText || 'failed'}`));
  await page.goto("https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL("https://auth-uat.ep.com/as/authorize?client_id=17004965-b0bd-40cb-83b7-78f29e8e83c0&response_type=code&scope=ep+openid&redirect_uri=https%3A%2F%2Fuk.staging.epcastingportal.com%2Foauth%2Fep%2Fcallback%3Fsite_id%3D1%26came_from%3D%252Fmy%252Fdiary");
  await expect(page).toHaveTitle("Sign On");
  await expect(page.getByText(/2 new console errors\./i).first()).toBeVisible();
  await expect(page.getByText(/Help © 2025 Entertainment Partners\./i).first()).toBeVisible();
  expect(failedNetworkRequests.some((request) => request.includes("/as/tailwindcss") && request.includes("403"))).toBeTruthy();
});
