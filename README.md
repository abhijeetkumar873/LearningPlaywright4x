# LearningPlaywright4x

Playwright TypeScript learning repository with examples covering browser automation and test framework features.

## Topics Covered

- Playwright installation and project setup
- Test discovery and test runner commands
- Browser projects: Chromium, Firefox, and WebKit
- Desktop and mobile device configurations
- Page navigation and URL verification
- Locators and CSS or XPath selectors
- User actions: click, fill, type, select, hover, and upload
- Assertions with `expect`
- Multiple browser contexts and pages
- Test annotations and test organization
- Headed and headless test execution
- Trace viewer and Playwright HTML reports
- Screenshots and visual debugging
- Network interception and API testing
- Handling dialogs and browser events
- CI/CD execution with GitHub Actions
- Test retries, parallel execution, and workers

## Getting Started

```bash
npm install
npx playwright install
```

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run one test file:

```bash
npx playwright test tests/01_Playwright_Basic/04_tta-verify.spec.ts
```

Run a test in headed mode:

```bash
npx playwright test tests/01_Playwright_Basic/04_tta-verify.spec.ts --headed
```

Run tests in one browser project:

```bash
npx playwright test --project=chromium
```