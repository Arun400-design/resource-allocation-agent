import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { WorkOrderData } from '../test-data/types';

export class WorkOrderPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Work Orders');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Work Orders');
    await expect(this.page.getByRole('table')).toBeVisible();
  }

  async createWorkOrder(workOrder: WorkOrderData): Promise<void> {
    await this.page.getByRole('button', { name: 'Create Work Order' }).click();
    await this.page.getByLabel(/work order|order id/i).fill(workOrder.id);
    await this.page.getByLabel(/product/i).fill(workOrder.product);
    await this.page.getByLabel(/priority/i).selectOption(workOrder.priority);
    await this.page.getByRole('button', { name: /save|create/i }).click();
  }

  async expectWorkOrderVisible(orderId: string): Promise<void> {
    await expect(this.page.getByText(orderId, { exact: true })).toBeVisible();
  }

  async changePriority(orderId: string, priority: string): Promise<void> {
    await this.page.getByText(orderId, { exact: true }).click();
    await this.page.getByLabel(/priority/i).selectOption(priority);
    await this.page.getByRole('button', { name: /save|update/i }).click();
  }

  async cancelWorkOrder(orderId: string): Promise<void> {
    await this.page.getByText(orderId, { exact: true }).click();
    await this.page.getByRole('button', { name: /cancel work order|cancel/i }).click();
    await this.page.getByRole('button', { name: /confirm|yes/i }).click();
  }
}
