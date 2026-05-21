import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: ['tests/**/*.spec.ts', 'generated-tests/**/*.generated.spec.ts'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    headless: process.env.HEADLESS !== 'false',
    // Accept self-signed / expired certs on staging clusters
    ignoreHTTPSErrors: true,
    // Record video when RECORD_VIDEO=true (set by dashboard when visualIntelligenceEnabled)
    video: process.env.RECORD_VIDEO === 'true' ? 'on' : 'off',
    // Save screenshots on failure
    screenshot: process.env.RECORD_VIDEO === 'true' ? 'on' : 'only-on-failure',
  },
  // Write all artifacts (videos, screenshots) into the session outputDir
  outputDir: process.env.SESSION_OUTPUT_DIR || 'test-results',
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
