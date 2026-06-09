import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Admin');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Admin');
    await expect(this.page.getByRole('heading', { name: 'Access' })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'Integration' })).toBeVisible();
  }
}
