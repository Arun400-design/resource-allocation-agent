import { Page, expect } from '@playwright/test';
import type { TestUser } from '../test-data/users';

/**
 * Authenticates a user through the UI when a login screen is available.
 */
export async function loginByUi(page: Page, user: TestUser): Promise<void> {
  await page.goto('/login');
  await page.getByLabel(/email|username/i).fill(user.username);
  await page.getByLabel(/password/i).fill(user.password);
  await page.getByRole('button', { name: /log in|sign in/i }).click();
  await expect(page.getByRole('heading', { name: /dashboard|command center/i })).toBeVisible();
}

/**
 * Creates an authenticated browser state using a pre-issued token for CI and API-seeded flows.
 */
export async function seedAuthenticatedSession(page: Page, token: string, role: string): Promise<void> {
  await page.addInitScript(({ authToken, userRole }) => {
    window.localStorage.setItem('authToken', authToken);
    window.localStorage.setItem('userRole', userRole);
  }, { authToken: token, userRole: role });
}
