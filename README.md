# LearningPlaywright4x

Playwright with TypeScript learning repository containing browser automation examples, practice assignments, and test-runner concepts.

## Skills Learned

![Playwright skills learned](docs/playwright-skills.svg)

The current examples cover:

- Writing tests with Playwright's `test`, fixtures, and `expect`
- Navigating pages and checking titles, headings, and visible elements
- Locating controls with CSS, XPath, role, and text locators
- Filling and submitting login forms
- Working with date-picker controls and appointment forms
- Creating and closing browser, context, and page instances
- Configuring viewport, locale, timezone, geolocation, and mobile contexts
- Grouping tests with `test.describe` and using `skip`, `fixme`, `fail`, and `slow`
- Using navigation options such as `waitUntil` and `referer`
- Running tests with Chromium, viewing HTML reports, and using GitHub Actions

## Project Structure

- `tests/01_Playwright_Basic/` - Test runner basics and direct Playwright examples
- `tests/02_Test_Annotations/` - Test annotations and grouped scenarios
- `tests/04_BCP_Browser_BrowserContext_Page/` - Browser, context, page, and device configuration
- `tests/05_Locator_Commands/` - Navigation and locator practice
- `tests/TASKS ASSIGNMENTS/` - Student login and Katalon Cura practice assignments
- `playwright.config.ts` - Test discovery and Chromium project configuration
- `.github/workflows/playwright.yml` - GitHub Actions workflow

## Getting Started

```bash
npm install
npx playwright install
```

## Test File Naming

Playwright discovers test files named `*.spec.ts` or `*.test.ts` by default. Standalone scripts that should not run under the test runner should use another suffix, such as `.ts`.

## Running Tests

Run all discovered tests:

```bash
npx playwright test
```

Run the Katalon Cura assignment in headed mode:

```bash
npx playwright test "tests/TASKS ASSIGNMENTS/02_Katalon_Cura.spec.ts" --headed
```

Run tests in the configured Chromium project:

```bash
npx playwright test --project=chromium
```

Open the most recent HTML report:

```bash
npx playwright show-report
```