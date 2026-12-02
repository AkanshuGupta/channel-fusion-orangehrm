# OrangeHRM Playwright Tests

Playwright end-to-end tests for the OrangeHRM demo site. The framework uses TypeScript, the Page Object Model, fixtures, environment-based credentials, and reusable authenticated browser storage state.

## Requirements

- Node.js and npm
- Playwright browser dependencies (install Chromium with `npx playwright install chromium` if needed)
- OrangeHRM demo credentials

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set the demo URL and credentials:

   ```dotenv
   BASE_URL=https://opensource-demo.orangehrmlive.com
   ORANGEHRM_USERNAME=your_username
   ORANGEHRM_PASSWORD=your_password
   ```

   Keep `.env` private; it is excluded from Git.

The Playwright setup project logs in once per run and stores the authenticated browser state in `.auth/admin.json`. The Chromium test project reuses that state.

## Run tests

```sh
npm test                 # Full test suite
npm run test:smoke        # Tests tagged @smoke
npm run test:regression   # Tests tagged @regression
npm run test:headed       # Full suite in a visible browser
npm run test:report       # Open the HTML report
```

Run a specific test file or headed tag group with Playwright directly:

```sh
npx playwright test src/tests/dashboard.spec.ts
npx playwright test --grep @smoke --headed
```

## Test tags

| Test area | Smoke | Regression |
| --- | --- | --- |
| Dashboard loads | Yes | Yes |
| Dashboard header and side-panel visual checks | No | Yes |
| Employee create and delete | Yes | Yes |
| Employee read and update | No | Yes |

## Project structure

```text
src/data/       Unique test data factory
src/fixtures/   Reusable Playwright fixtures
src/pages/      Page Object classes
src/tests/      Dashboard, employee, and authentication tests
test-data/  Visual screenshot baselines
```

Employee tests create unique records and clean them up after each test. Dashboard visual tests compare the header and side-panel against PNG baselines in `test-data/`.

See [TEST-FAILURE-NOTE.md](./TEST-FAILURE-NOTE.md) for known development failures and the outstanding employee update verification.

To intentionally update visual baselines after reviewing a UI change:

```sh
npx playwright test src/tests/dashboard.spec.ts --update-snapshots
```

Test results and the HTML report are written to `test-results/` and `playwright-report/`.
