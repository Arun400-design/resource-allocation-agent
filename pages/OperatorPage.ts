import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { OperatorData } from '../test-data/types';

export class OperatorPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Operators');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Operators');
    await this.expectText('People capacity');
  }

  async createOperator(operator: OperatorData): Promise<void> {
    await this.page.getByRole('button', { name: /add operator|create operator/i }).click();
    await this.page.getByLabel(/employee id/i).fill(operator.employeeId);
    await this.page.getByLabel(/name/i).fill(operator.name);
    await this.page.getByLabel(/shift/i).selectOption(operator.shift);
    await this.page.getByRole('button', { name: /save|create/i }).click();
  }

  async expectOperatorVisible(name: string): Promise<void> {
    await expect(this.page.getByText(name, { exact: true })).toBeVisible();
  }
}
