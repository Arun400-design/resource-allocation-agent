import { test, expect } from '../../fixtures/test';
import { users } from '../../test-data/users';

test.describe('Authentication and authorization', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed authentication test', { status: testInfo.status });
  });

  test.fixme('should allow valid login for manufacturing supervisor', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.supervisor.username, users.supervisor.password);
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
  });

  test.fixme('should reject invalid login credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('bad-user@example.com', 'wrong-password');
    await loginPage.expectInvalidLogin();
  });

  test.fixme('should terminate session after logout', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.supervisor.username, users.supervisor.password);
    await loginPage.logout();
    await expect(page.getByRole('button', { name: /log in|sign in/i })).toBeVisible();
  });

  test.fixme('should redirect expired session to login page', async ({ page }) => {
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/dashboard');
    await expect(page.getByRole('button', { name: /log in|sign in/i })).toBeVisible();
  });
});
