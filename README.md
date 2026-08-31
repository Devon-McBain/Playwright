# OrangeHRM Playwright Project

This repository is a Playwright TypeScript automation project for the public OrangeHRM demo site at https://opensource-demo.orangehrmlive.com. It combines a Page Object Model (POM) for browser flows with API-based validation so the suite reflects both real UI behaviour and authenticated backend checks.

The current implementation is intended to support:

- UI automation for login, dashboard, logout, search, and admin flows
- API verification for employee listing and creation
- environment-based configuration for local/staging/production-style use
- multi-browser execution in CI
- reuse of common page objects and shared test data

## Live application under test

- Base URL: https://opensource-demo.orangehrmlive.com
- Default admin account: Admin / admin123
- Standard app routes used in tests:
  - /web/index.php/auth/login
  - /web/index.php/dashboard/index
  - /web/index.php/pim/viewEmployeeList
  - /web/index.php/admin/viewSystemUsers
  - /web/index.php/api/v2/pim/employees

## Project structure

```text
Playwright/
├── .env.example
├── .github/
│   └── workflows/
│       └── playwright.yml
├── config/
│   └── environments.ts
├── data/
│   └── test-data.ts
├── fixtures/
│   └── api.ts
├── pages/
│   ├── AdminPage.ts
│   ├── BasePage.ts
│   ├── EmployeeFormPage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── PIMPage.ts
│   └── TopNavPage.ts
├── tests/
│   ├── api/
│   │   ├── employee-creation.api.spec.ts
│   │   ├── employee-list.api.spec.ts
│   │   └── health.api.spec.ts
│   ├── ui/
│   │   ├── admin-user-management.spec.ts
│   │   ├── employee-creation.spec.ts
│   │   ├── employee-search.spec.ts
│   │   ├── home.spec.ts
│   │   ├── invalid-login.spec.ts
│   │   ├── logout.spec.ts
│   │   └── parameterized-login.spec.ts
│   └── example.spec.ts
├── .gitignore
├── package.json
├── playwright.config.ts
├── README.md
├── tsconfig.json
├── playwright-report/
├── test-results/
└── node_modules/
```

## Directory responsibilities

### config/

- environment-specific URLs and credentials are defined in [config/environments.ts](config/environments.ts)
- this supports switching between local/staging/production-style config values via ENVIRONMENT, BASE_URL, and API_BASE_URL

### data/

- [data/test-data.ts](data/test-data.ts) centralizes environment-aware defaults used by UI flows and smoke tests
- this avoids hard-coding user details into multiple specs

### fixtures/

- [fixtures/api.ts](fixtures/api.ts) defines a reusable API request helper interface
- it follows Playwright fixture conventions so API tests can be expanded cleanly

### pages/

Each page object encapsulates selectors and actions for a page or feature area:

- [pages/BasePage.ts](pages/BasePage.ts): shared navigation helpers
- [pages/LoginPage.ts](pages/LoginPage.ts): login form and invalid credential validation
- [pages/HomePage.ts](pages/HomePage.ts): dashboard expectations
- [pages/PIMPage.ts](pages/PIMPage.ts): employee search and employee-list interactions
- [pages/AdminPage.ts](pages/AdminPage.ts): admin user search flow
- [pages/TopNavPage.ts](pages/TopNavPage.ts): logout and top-nav interactions
- [pages/EmployeeFormPage.ts](pages/EmployeeFormPage.ts): add-employee form helpers

The POM pattern keeps selectors and assertions close to the page behavior and reduces duplication across tests.

## Current test suite

### UI tests

#### Login and auth
- [tests/ui/home.spec.ts](tests/ui/home.spec.ts): smoke test that verifies the app loads and the dashboard appears after login
- [tests/ui/invalid-login.spec.ts](tests/ui/invalid-login.spec.ts): invalid credentials are rejected and the user remains on the login page
- [tests/ui/parameterized-login.spec.ts](tests/ui/parameterized-login.spec.ts): data-driven login scenarios for success and failure combinations
- [tests/ui/logout.spec.ts](tests/ui/logout.spec.ts): logs the user out and validates the redirect back to login

#### Search and admin flows
- [tests/ui/employee-search.spec.ts](tests/ui/employee-search.spec.ts): verifies employee listing search behavior against the OrangeHRM PIM screen
- [tests/ui/admin-user-management.spec.ts](tests/ui/admin-user-management.spec.ts): checks the system user search flow in the Admin area

#### Employee creation UI note
- [tests/ui/employee-creation.spec.ts](tests/ui/employee-creation.spec.ts) is intentionally skipped because the public OrangeHRM demo uses a custom switch component for the Create Login Details toggle that blocks a reliable standard browser interaction path.
- Instead, the reliable employee-creation scenario is covered by the API-based test in [tests/api/employee-creation.api.spec.ts](tests/api/employee-creation.api.spec.ts).

### API tests

- [tests/api/employee-list.api.spec.ts](tests/api/employee-list.api.spec.ts): authenticated GET request to the employee listing endpoint
- [tests/api/employee-creation.api.spec.ts](tests/api/employee-creation.api.spec.ts): authenticated POST to create a new employee using a valid OrangeHRM employee ID format
- [tests/api/health.api.spec.ts](tests/api/health.api.spec.ts): basic authenticated API smoke check

### Example smoke test

- [tests/example.spec.ts](tests/example.spec.ts): minimal smoke test showing that the app loads and the page renders without crashing

## Environment handling

The project reads environment values from the process or the local .env file. The default template is stored in [.env.example](.env.example):

```bash
ENVIRONMENT=local
BASE_URL=https://opensource-demo.orangehrmlive.com
API_BASE_URL=https://opensource-demo.orangehrmlive.com/web/index.php/api/v2
DEFAULT_USERNAME=Admin
DEFAULT_PASSWORD=admin123
```

This allows the same suite to be run against different URLs without changing the test logic itself.

## Playwright configuration

The project config in [playwright.config.ts](playwright.config.ts) includes:

- a shared base URL from environment settings
- test retries and timing defaults
- HTML reporting
- screenshot and video capture on failure
- browser projects for Chromium, Firefox, and WebKit

## Scripts

The commands in [package.json](package.json) are organized by test type:

```bash
npm test
npm run test:ui
npm run test:api
npm run test:smoke
npm run test:headed
npm run test:debug
npm run report
npm run check
```

### Useful examples

```bash
# run everything
npx playwright test --project=chromium

# run only UI tests
npx playwright test tests/ui --project=chromium

# run only API tests
npx playwright test tests/api --project=chromium

# run a single test file
npx playwright test tests/ui/logout.spec.ts --project=chromium
npx playwright test tests/api/employee-creation.api.spec.ts --project=chromium

# run against a specific environment
ENVIRONMENT=local npx playwright test
BASE_URL=https://opensource-demo.orangehrmlive.com npx playwright test
```

## CI configuration

The GitHub Actions workflow under [.github/workflows](.github/workflows) is designed to run the suite against multiple browsers and upload reports. The project is set up to be CI-friendly through:

- browser matrix execution
- artifact capture for reports and traces
- environment-based URL handling
- headless execution by default

## Verified state

The current Chromium suite was verified in this workspace with:

```bash
cd /workspaces/Playwright && npx playwright test --project=chromium
```

and the latest result was:

- 12 passed
- 1 skipped
- exit code 0

## Notes and recommended extension points

This project is structured for continued growth. Typical next areas would include:

- additional PIM employee lifecycle tests
- leave management workflows
- attendance and time tracking validation
- more admin module checks
- API auth and negative-path validation
- visual regression checks

The current setup balances realistic OrangeHRM coverage with maintainable automation patterns, making it a solid foundation for more advanced scenarios.