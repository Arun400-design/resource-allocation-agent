import { Page } from '@playwright/test';

/**
 * Registers deterministic API responses for local UI development and contract-style tests.
 */
export async function mockCoreApiResponses(page: Page): Promise<void> {
  await page.route('**/api/reports/kpis', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ oee: 81, throughput: 1248, downtimeMinutes: 42 })
    });
  });

  await page.route('**/api/allocations', async (route) => {
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ allocationId: 'ALLOC-1001', status: 'Created' })
    });
  });
}
