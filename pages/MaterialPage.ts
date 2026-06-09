import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { MaterialData } from '../test-data/types';

export class MaterialPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Materials');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Materials');
    await this.expectText('Material readiness');
  }

  async reserveMaterial(materialId: string): Promise<void> {
    await this.page.getByText(materialId, { exact: true }).click();
    await this.page.getByRole('button', { name: /reserve/i }).click();
  }

  async createMaterial(material: MaterialData): Promise<void> {
    await this.page.getByRole('button', { name: /add material|create material/i }).click();
    await this.page.getByLabel(/material id/i).fill(material.materialId);
    await this.page.getByLabel(/description/i).fill(material.description);
    await this.page.getByLabel(/available/i).fill(String(material.availableQuantity));
    await this.page.getByRole('button', { name: /save|create/i }).click();
  }

  async expectShortageVisible(): Promise<void> {
    await expect(this.page.getByText('Shortage')).toBeVisible();
  }
}
