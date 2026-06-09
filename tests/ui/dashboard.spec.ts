import { test, expect } from '../../fixtures/test';
import { expectAppShellVisible } from '../../helpers/assertions.helper';

test.describe('Dashboard and shell', () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.open();
  });

  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed dashboard test', { status: testInfo.status });
  });

  test('should display supervisor dashboard with critical operational KPIs', async ({ page, dashboardPage }) => {
    await expectAppShellVisible(page);
    await dashboardPage.expectLoaded();
    await expect(page.getByText('Utilization')).toBeVisible();
    await expect(page.getByText('Throughput')).toBeVisible();
    await expect(page.getByText('Delay Risk')).toBeVisible();
    await expect(page.getByText('Downtime')).toBeVisible();
  });

  test('should display action queue for immediate supervisor decisions', async ({ dashboardPage }) => {
    await dashboardPage.expectActionQueueVisible();
  });
});
