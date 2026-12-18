import { defineConfig, devices } from '@playwright/test';
import { loadEnvironment } from './config/environments';

const env = loadEnvironment();
const isCI = !!process.env.CI;

export default defineConfig({
  timeout: 60_000,
  expect: { timeout: env.expectTimeout },
  fullyParallel: true,
  forbidOnly: isCI,
  retries: env.retries,
  workers: isCI ? 2 : undefined,
  outputDir: `test-results/${env.name}`,

  reporter: [
    ['list'],
    ['html', { outputFolder: `playwright-report/${env.name}`, open: 'never' }],
    ['./reporters/SummaryReporter.ts', { environment: env.name, outputDir: 'reports' }],
  ],

  projects: [
    {
      name: 'unit',
      testDir: './tests/unit',
    },
    {
      name: 'e2e',
      testDir: './tests/e2e/specs',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.baseUrl,
        actionTimeout: env.actionTimeout,
        navigationTimeout: env.navigationTimeout,
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },
  ],
});
