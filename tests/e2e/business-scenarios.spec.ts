import { test, expect } from '../../fixtures/test';

test.describe('End-to-end business scenarios', () => {
  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed E2E scenario', { status: testInfo.status });
  });

  test('Scenario 1: supervisor applies recommended allocation bundle for work order execution', async ({ page, dashboardPage, allocationPage, monitoringPage }) => {
    await dashboardPage.open();
    await dashboardPage.expectLoaded();
    await allocationPage.open();
    await allocationPage.expectRecommendedBundleVisible();
    await allocationPage.applyRecommendedBundle();
    await expect(page.getByText('WO-1057 recommended bundle')).toBeVisible();
    await monitoringPage.open();
    await monitoringPage.expectLoaded();
  });

  test('Scenario 2: machine breakdown is visible and supervisor can move to allocation board', async ({ page, dashboardPage, machinePage, allocationPage }) => {
    await dashboardPage.open();
    await dashboardPage.expectText('PRS-12 is down and blocking press work.');
    await machinePage.open();
    await machinePage.expectText('Breakdown');
    await allocationPage.open();
    await allocationPage.expectLoaded();
    await expect(page.getByText('PRS-12')).toBeVisible();
  });

  test('Scenario 3: material shortage is visible before material reservation decision', async ({ materialPage, allocationPage }) => {
    await materialPage.open();
    await materialPage.expectShortageVisible();
    await allocationPage.open();
    await allocationPage.expectText('MAT-442');
    await allocationPage.expectText('Short');
  });

  test('Scenario 4: operator absence is visible and recommendation chooses available operator', async ({ operatorPage, allocationPage }) => {
    await operatorPage.open();
    await operatorPage.expectText('Absent');
    await allocationPage.open();
    await allocationPage.expectText('Ana Rios has the needed skills.');
  });

  test('Scenario 5: plant manager reviews KPI dashboard', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'KPIs' }).click();
    await expect(page.getByText('OEE 81%')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Output Trend' })).toBeVisible();
  });
});
