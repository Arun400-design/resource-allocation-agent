import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

const environmentFile = process.env.ENV_FILE || '.env';
dotenv.config({ path: environmentFile });

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: {
    timeout: 10_000
  },
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 4 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit/results.xml' }],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  use: {
    baseURL,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    testIdAttribute: 'data-testid'
  },
  webServer: process.env.SKIP_WEB_SERVER === 'true' ? undefined : {
    command: 'npx http-server . -p 4173 -c-1',
    url: baseURL,
    reuseExistingServer: !isCI,
    timeout: 120_000
  },
  projects: [
    {
      name: 'api',
      testMatch: /.*api.*\.spec\.ts/,
      use: {
        baseURL: process.env.API_BASE_URL || `${baseURL}/api`
      }
    },
    {
      name: 'chromium',
      testIgnore: /.*api.*\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], channel: 'chrome' }
    },
    {
      name: 'firefox',
      testIgnore: /.*api.*\.spec\.ts/,
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      testIgnore: /.*api.*\.spec\.ts/,
      use: { ...devices['Desktop Safari'] }
    },
    {
      name: 'mobile-chrome',
      testIgnore: /.*api.*\.spec\.ts/,
      use: { ...devices['Pixel 7'], channel: 'chrome' }
    }
  ],
  outputDir: 'test-results/artifacts'
});
