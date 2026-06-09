# Simple Playwright E2E Plan

## Goal

Validate the most important shop-floor flow with one clear Playwright test before adding more coverage.

## Scope

Start with the static prototype workflow that exists today:

1. Open the Supervisor Dashboard.
2. Verify critical KPIs are visible.
3. Open the Allocation Board.
4. Apply the recommended resource bundle.
5. Verify conflicts are cleared.
6. Open Monitoring.
7. Verify live operational state is visible.
8. Open KPIs.
9. Verify plant manager KPI view is visible.

Authentication, real work-order creation, backend persistence, and logout should be added when the application has those screens/APIs.

## Test File

`tests/e2e/simple-shop-floor-allocation.spec.ts`

## Test Name

`should validate the supervisor allocation flow from dashboard to KPI review`

## Locator Rules

Use Playwright user-facing locators:

- `page.getByRole()`
- `page.getByText()`
- `page.getByLabel()` when forms exist
- `page.getByTestId()` when stable test IDs exist

Avoid hardcoded waits and avoid raw CSS locators unless there is no accessible alternative.

## Assertions

Use web-first assertions only:

- `toBeVisible()`
- `toHaveText()`
- `toContainText()`

## Execution

Run only the simple E2E path:

```bash
npm run test:simple
```

Run it in Chromium only:

```bash
npm run test:simple -- --project=chromium
```

## Next Tests To Add Later

1. Login and logout.
2. Create work order.
3. Assign operator, machine, and material separately.
4. Validate material shortage.
5. Validate machine breakdown reallocation.
6. Validate operator absence reallocation.
7. Validate role-based access.
