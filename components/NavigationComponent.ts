import { expect, Page } from '@playwright/test';

export class NavigationComponent {
  constructor(private readonly page: Page) {}

  /**
   * Opens a top-level application module from the sidebar.
   */
  async open(moduleName: string): Promise<void> {
    await this.page.getByRole('button', { name: moduleName }).click();
  }

  /**
   * Verifies that all business modules are available in the shell navigation.
   */
  async expectCoreModulesVisible(): Promise<void> {
    const modules = ['Dashboard', 'Work Orders', 'Allocation Board', 'Operators', 'Machines', 'Materials', 'Monitoring', 'KPIs', 'Alerts', 'Admin'];
    for (const moduleName of modules) {
      await expect(this.page.getByRole('button', { name: moduleName })).toBeVisible();
    }
  }
}
