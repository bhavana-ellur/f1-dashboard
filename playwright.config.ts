import { defineConfig, devices } from '@playwright/test';

// Tests run against the live, deployed dashboard.
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts', // keeps Vitest from picking these files up
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://f1-dashboard-gamma-azure.vercel.app',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});