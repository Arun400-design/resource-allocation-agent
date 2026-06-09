import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Dashboard');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Supervisor Dashboard');
    await this.expectText('Utilization');
    await this.expectText('Priority Work');
  }

  async expectActionQueueVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Action Queue' })).toBeVisible();
    await expect(this.page.getByText('WO-1057 needs operator, machine, material.')).toBeVisible();
  }
}
