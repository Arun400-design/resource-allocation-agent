import { expect, Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /**
   * Opens a route relative to the configured Playwright baseURL.
   */
  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Selects an application navigation item by accessible button name.
   */
  async openModule(name: string): Promise<void> {
    await this.page.getByRole('button', { name }).click();
  }

  /**
   * Verifies that a heading is visible on the current view.
   */
  async expectHeading(name: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name })).toBeVisible();
  }

  /**
   * Verifies that key page text is visible without relying on brittle selectors.
   */
  async expectText(text: string | RegExp): Promise<void> {
    await expect(this.page.getByText(text)).toBeVisible();
  }
}
