import { expect, Page } from '@playwright/test';

export class AllocationBoardComponent {
  constructor(private readonly page: Page) {}

  /**
   * Applies the visible recommended allocation bundle.
   */
  async applyRecommendedBundle(): Promise<void> {
    await this.page.getByRole('button', { name: 'Apply Bundle' }).click();
  }

  /**
   * Drags a resource card into the active allocation column.
   */
  async dragCardToActive(cardName: string): Promise<void> {
    await this.page.getByText(cardName, { exact: true }).dragTo(this.page.getByRole('heading', { name: 'Active' }));
  }

  /**
   * Verifies that the allocation board shows the main resource lanes.
   */
  async expectLanesVisible(): Promise<void> {
    for (const lane of ['Work', 'Operators', 'Machines', 'Materials', 'Active']) {
      await expect(this.page.getByRole('heading', { name: lane })).toBeVisible();
    }
  }
}
