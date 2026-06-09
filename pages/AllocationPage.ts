import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { AllocationBoardComponent } from '../components/AllocationBoardComponent';

export class AllocationPage extends BasePage {
  readonly board: AllocationBoardComponent;

  constructor(page: Page) {
    super(page);
    this.board = new AllocationBoardComponent(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.openModule('Allocation Board');
  }

  async expectLoaded(): Promise<void> {
    await this.expectHeading('Allocation Board');
    await this.board.expectLanesVisible();
  }

  async applyRecommendedBundle(): Promise<void> {
    await this.board.applyRecommendedBundle();
  }

  async expectConflictDetectionVisible(): Promise<void> {
    await expect(this.page.getByText(/conflicts detected|conflicts remaining|0 conflicts/i)).toBeVisible();
  }

  async expectRecommendedBundleVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Recommended Bundle' })).toBeVisible();
    await expect(this.page.getByText('Ana Rios has the needed skills.')).toBeVisible();
  }
}
