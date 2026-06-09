import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { MachineData } from '../test-data/types';

export class MachinePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Machines');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Machines');
    await this.expectText('Equipment status');
  }

  async createMachine(machine: MachineData): Promise<void> {
    await this.page.getByRole('button', { name: /add machine|create machine/i }).click();
    await this.page.getByLabel(/machine id/i).fill(machine.machineId);
    await this.page.getByLabel(/type/i).fill(machine.type);
    await this.page.getByLabel(/capacity/i).fill(String(machine.capacity));
    await this.page.getByRole('button', { name: /save|create/i }).click();
  }

  async scheduleMaintenance(machineId: string): Promise<void> {
    await this.page.getByText(machineId, { exact: true }).click();
    await this.page.getByRole('button', { name: /schedule maintenance/i }).click();
    await this.page.getByRole('button', { name: /save|schedule/i }).click();
  }

  async expectMachineVisible(machineId: string): Promise<void> {
    await expect(this.page.getByText(machineId, { exact: true })).toBeVisible();
  }
}
