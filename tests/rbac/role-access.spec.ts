import { test, expect } from '../../fixtures/test';
import { users } from '../../test-data/users';

test.describe('Role-based access control', () => {
  test.skip(process.env.RUN_RBAC_TESTS !== 'true', 'Set RUN_RBAC_TESTS=true when authentication and role enforcement are available.');

  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed RBAC test', { status: testInfo.status });
  });

  test('Manufacturing Supervisor should access allocation workflows', async ({ loginPage, allocationPage }) => {
    await loginPage.open();
    await loginPage.login(users.supervisor.username, users.supervisor.password);
    await allocationPage.open();
    await allocationPage.expectLoaded();
  });

  test('Operator should not access administration portal', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(users.operator.username, users.operator.password);
    await page.goto('/admin');
    await expect(page.getByText(/not authorized|access denied/i)).toBeVisible();
  });

  test('Plant Manager should access KPI dashboard without allocation edit controls', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(users.plantManager.username, users.plantManager.password);
    await page.getByRole('button', { name: 'KPIs' }).click();
    await expect(page.getByText('OEE')).toBeVisible();
    await expect(page.getByRole('button', { name: /apply bundle|new allocation/i })).toBeHidden();
  });
});
