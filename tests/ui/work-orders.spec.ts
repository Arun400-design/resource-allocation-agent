import { test, expect } from '../../fixtures/test';
import { createWorkOrder } from '../../test-data/factories';

test.describe('Work order management', () => {
  test.beforeEach(async ({ workOrderPage }) => {
    await workOrderPage.open();
  });

  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed work order test', { status: testInfo.status });
  });

  test('should display active work orders with status, priority, and next action', async ({ page, workOrderPage }) => {
    await workOrderPage.expectLoaded();
    await expect(page.getByRole('columnheader', { name: 'Work Order' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Next Action' })).toBeVisible();
    await workOrderPage.expectWorkOrderVisible('WO-1057');
  });

  test.fixme('should create work order', async ({ workOrderPage }) => {
    const workOrder = createWorkOrder();
    await workOrderPage.createWorkOrder(workOrder);
    await workOrderPage.expectWorkOrderVisible(workOrder.id);
  });

  test.fixme('should edit work order priority', async ({ workOrderPage }) => {
    await workOrderPage.changePriority('WO-1057', 'Critical');
    await workOrderPage.expectText('Critical');
  });

  test.fixme('should cancel work order', async ({ workOrderPage }) => {
    await workOrderPage.cancelWorkOrder('WO-1057');
    await workOrderPage.expectText('Cancelled');
  });

  test.fixme('should delete work order after confirmation', async ({ page }) => {
    await page.getByText('WO-1060', { exact: true }).click();
    await page.getByRole('button', { name: /delete/i }).click();
    await page.getByRole('button', { name: /confirm|yes/i }).click();
    await expect(page.getByText('WO-1060', { exact: true })).toBeHidden();
  });
});
