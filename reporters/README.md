# Reporting

The framework is configured for three report outputs:

- HTML: `playwright-report`
- JUnit: `test-results/junit/results.xml`
- Allure: `allure-results`

Commands:

```bash
npm test
npm run report
npm run allure:generate
npm run allure:open
```

CI pipelines publish `playwright-report`, `test-results`, and `allure-results` as build artifacts.
