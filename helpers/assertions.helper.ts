import { expect, Page } from '@playwright/test';

/**
 * Verifies that common application shell elements are visible after navigation.
 */
export async function expectAppShellVisible(page: Page): Promise<void> {
  await expect(page.getByRole('button', { name: 'Dashboard' })).toBeVisible();
  await expect(page.getByText('ERP sync healthy')).toBeVisible();
}

/**
 * Verifies that a business alert is visible by alert title.
 */
export async function expectBusinessAlert(page: Page, title: string): Promise<void> {
  await expect(page.getByText(title, { exact: true })).toBeVisible();
}
