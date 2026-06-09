import { test, expect } from '../../fixtures/test';

test.describe('Simple shop floor allocation E2E flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed simple shop floor E2E flow', { status: testInfo.status });
  });

  test('should validate the supervisor allocation flow from dashboard to KPI review', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Supervisor Dashboard' })).toBeVisible();
    const dashboard = page.getByLabel('Supervisor Dashboard');
    await expect(dashboard.getByText('Utilization', { exact: true })).toBeVisible();
    await expect(dashboard.getByText('Throughput', { exact: true })).toBeVisible();
    await expect(dashboard.getByText('Delay Risk', { exact: true })).toBeVisible();
    await expect(dashboard.getByText('Downtime', { exact: true })).toBeVisible();

    await page.getByRole('button', { name: 'Allocation Board' }).click();
    const allocationBoard = page.getByLabel('Allocation Board', { exact: true });
    await expect(allocationBoard.getByRole('heading', { name: 'Allocation Board' })).toBeVisible();
    await expect(allocationBoard.getByRole('heading', { name: 'Recommended Bundle' })).toBeVisible();
    await expect(allocationBoard.getByText('Ana Rios has the needed skills.')).toBeVisible();

    await page.getByRole('button', { name: 'Apply Bundle' }).click();
    await expect(page.getByText('WO-1057 recommended bundle')).toBeVisible();
    await expect(page.getByText('0 conflicts detected')).toBeVisible();

    await page.getByRole('button', { name: 'Monitoring' }).click();
    const monitoring = page.getByLabel('Monitoring');
    await expect(monitoring.getByRole('heading', { name: 'Monitoring' })).toBeVisible();
    await expect(monitoring.getByText('Active Orders')).toBeVisible();
    await expect(monitoring.getByRole('heading', { name: 'Latest Events' })).toBeVisible();

    await page.getByRole('button', { name: 'KPIs' }).click();
    const kpis = page.getByLabel('KPIs');
    await expect(kpis.getByRole('heading', { name: 'KPIs' })).toBeVisible();
    await expect(kpis.getByText('OEE 81%')).toBeVisible();
    await expect(kpis.getByRole('heading', { name: 'Output Trend' })).toBeVisible();
  });
});
