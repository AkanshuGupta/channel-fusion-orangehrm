# OrangeHRM test failure note

## Application and framework

The tests target the OrangeHRM Open Source demo at `https://opensource-demo.orangehrmlive.com/`. The explored flow was login, dashboard, and PIM employee management. The login page displays the demo credentials; the framework reads the configured username and password from `.env` instead of embedding them in test code.

The framework uses Page Objects for login, dashboard, and employee actions. An authentication setup test signs in once and saves Playwright storage state (including cookies and local storage) to `.auth/admin.json`; Chromium tests reuse that state. Employee fixtures use a data factory to generate distinct employee names and IDs.

## Failures observed while developing

| Area | Observed failure | Explanation / current status |
| --- | --- | --- |
| Employee create | The test waited for a `Successfully Saved` toast that did not appear. | This was an invalid success condition: OrangeHRM navigated to the employee details page and displayed the employee heading. The create check now uses the redirect and heading instead. |
| Employee list navigation | A `page.goto()` sometimes aborted or the test timed out waiting for the employee list heading. | Navigation was interrupted while the app was changing pages, and the locator-based menu check was brittle. The page object now navigates directly and waits for the list heading. |
| Employee update | The update toast appeared, but the expected updated employee heading was absent. In another run the employee list still showed the old name after saving. | The success toast alone does not prove that the updated values are persisted and visible in subsequent reads. The update test remains unverified until the saved employee can be read back with the new name. Treat this as a genuine outstanding failure, not just a timeout to suppress. |
| Dashboard header screenshot | The initial comparison differed by about 2%, above the configured 1% threshold. | The user profile image varies between runs. The test masks that image; the refreshed baseline then passed comparison. |

## Current validation guidance

Run the update case directly to check whether the live demo persists the changed employee details:

```sh
npx playwright test src/tests/employee-crud.spec.ts --grep "updates an employee" --headed --workers=1
```

If it fails, inspect the Playwright error context and the response for the personal-details save request. Do not refresh the visual baseline or weaken the assertion to conceal a data-persistence failure.

The demo is a shared live service, so availability, response times, and its data may change independently of this test suite.
