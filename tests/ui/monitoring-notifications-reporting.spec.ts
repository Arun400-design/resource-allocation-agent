import { test, expect } from '../../fixtures/test';
import { expectBusinessAlert } from '../../helpers/assertions.helper';

test.describe('Monitoring, notifications, and reporting', () => {
  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed monitoring/reporting test', { status: testInfo.status });
  });

  test('should display live monitoring metrics and event stream', async ({ monitoringPage }) => {
    await monitoringPage.open();
    await monitoringPage.expectLoaded();
    await monitoringPage.expectLiveUpdateText();
  });

  test('should display machine breakdown, shortage, absence, and delay alerts', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Alerts' }).click();
    await expectBusinessAlert(page, 'PRS-12 breakdown');
    await expectBusinessAlert(page, 'MAT-442 shortage');
    await expectBusinessAlert(page, 'Operator absence');
    await expectBusinessAlert(page, 'WO-1057 delay risk');
  });

  test('should display KPI dashboards for plant manager review', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'KPIs' }).click();
    await expect(page.getByRole('heading', { name: 'KPIs' })).toBeVisible();
    await expect(page.getByText('OEE 81%')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Output Trend' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Downtime' })).toBeVisible();
  });
});
