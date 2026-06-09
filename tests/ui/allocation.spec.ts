import { test, expect } from '../../fixtures/test';

test.describe('Resource allocation', () => {
  test.beforeEach(async ({ allocationPage }) => {
    await allocationPage.open();
  });

  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed allocation test', { status: testInfo.status });
  });

  test('should display allocation lanes and conflict state', async ({ allocationPage }) => {
    await allocationPage.expectLoaded();
    await allocationPage.expectConflictDetectionVisible();
  });

  test('should display explainable resource recommendation', async ({ allocationPage }) => {
    await allocationPage.expectRecommendedBundleVisible();
  });

  test('should apply recommended bundle and clear conflicts', async ({ page, allocationPage }) => {
    await allocationPage.applyRecommendedBundle();
    await expect(page.getByText('WO-1057 recommended bundle')).toBeVisible();
    await expect(page.getByText('0 conflicts detected')).toBeVisible();
  });

  test.fixme('should prevent double booking of assigned operator', async ({ page }) => {
    await page.getByText('Drew Patel').click();
    await expect(page.getByText(/already assigned|double booking/i)).toBeVisible();
  });

  test.fixme('should validate skill constraints before assignment', async ({ page }) => {
    await page.getByText('WO-1057', { exact: true }).click();
    await page.getByText('Unqualified Operator').click();
    await expect(page.getByText(/skill mismatch|required skill/i)).toBeVisible();
  });

  test.fixme('should validate machine capacity constraints before assignment', async ({ page }) => {
    await page.getByText('Overloaded Machine').click();
    await expect(page.getByText(/capacity exceeded/i)).toBeVisible();
  });
});
