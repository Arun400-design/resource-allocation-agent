import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Opens the login route for applications with authentication enabled.
   */
  async open(): Promise<void> {
    await this.goto('/login');
  }

  /**
   * Signs in using accessible form controls.
   */
  async login(username: string, password: string): Promise<void> {
    await this.page.getByLabel(/email|username/i).fill(username);
    await this.page.getByLabel(/password/i).fill(password);
    await this.page.getByRole('button', { name: /log in|sign in/i }).click();
  }

  /**
   * Verifies that an invalid login error is visible.
   */
  async expectInvalidLogin(): Promise<void> {
    await expect(this.page.getByText(/invalid|incorrect|failed/i)).toBeVisible();
  }

  /**
   * Logs out through the application user menu.
   */
  async logout(): Promise<void> {
    await this.page.getByRole('button', { name: /account|profile|user/i }).click();
    await this.page.getByRole('menuitem', { name: /logout|log out|sign out/i }).click();
  }
}
