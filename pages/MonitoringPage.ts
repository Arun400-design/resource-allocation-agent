import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MonitoringPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Monitoring');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Monitoring');
    await expect(this.page.getByText('Active Orders')).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'Latest Events' })).toBeVisible();
  }

  async expectLiveUpdateText(): Promise<void> {
    await expect(this.page.getByText(/Simulated live/i)).toBeVisible();
  }
}
