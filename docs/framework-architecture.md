# Framework Architecture

## Folder Structure

```text
Resource_allocation/
├── api/                       # API clients for service-level tests
├── components/                # Reusable UI components
├── docs/                      # Test strategy and framework architecture
├── fixtures/                  # Custom Playwright fixtures
├── helpers/                   # Auth, assertion, API mocking helpers
├── pages/                     # Page Object Model classes
├── pipelines/                 # Azure DevOps and Jenkins pipelines
├── reporters/                 # Reporting notes and extensions
├── test-data/                 # Types, users, factories, mock data
├── tests/
│   ├── api/                   # API contract tests
│   ├── e2e/                   # End-to-end business workflows
│   ├── rbac/                  # Role-based access tests
│   └── ui/                    # UI functional tests
├── playwright.config.ts       # Playwright projects, reporters, retries
├── package.json               # NPM scripts and dependencies
└── tsconfig.json              # TypeScript configuration
```

## Design

The framework uses a layered structure:

1. Tests describe business behavior.
2. Fixtures provide typed page objects and API clients.
3. Page Objects encapsulate UI interactions.
4. Components encapsulate reusable page regions such as navigation and allocation board.
5. API clients encapsulate service calls.
6. Data factories generate unique parallel-safe test data.
7. Helpers provide common assertions, authentication setup, and mock routing.

## Page Objects

Generated Page Objects:

- Login Page
- Dashboard Page
- Work Order Page
- Operator Page
- Machine Page
- Material Page
- Allocation Page
- Monitoring Page
- Admin Page

## API Layer

Generated API clients:

- Auth API
- Work Orders API
- Resources API
- Materials API
- Reports API

## Test Data Strategy

- Static role users in `test-data/users.ts`.
- Typed domain models in `test-data/types.ts`.
- Unique factories in `test-data/factories.ts`.
- Random suffix utilities for parallel execution.
- Backend contract tests can be enabled with `RUN_API_CONTRACTS=true`.
- RBAC tests can be enabled with `RUN_RBAC_TESTS=true` when auth exists.

## Execution

Local static prototype smoke tests:

```bash
npm install
npx playwright install
npm test
```

API contracts when backend is available:

```bash
RUN_API_CONTRACTS=true npm run test:api
```

RBAC suite when auth is available:

```bash
RUN_RBAC_TESTS=true npm test -- tests/rbac
```
