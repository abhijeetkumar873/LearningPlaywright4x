# LearningPlaywright4x

Playwright with TypeScript learning repository. This project contains examples of browser automation, test structure, and test annotations.

## Skills Learned

![Playwright skills learned](docs/playwright-skills.svg)

The examples currently cover:

- Writing tests with `test`, fixtures, and `expect`
- Navigating pages and checking titles or visible elements
- Locating elements by role and `data-test` attributes
- Clicking controls and filling login forms
- Creating browser contexts and pages, then closing them cleanly
- Grouping related tests with `test.describe`
- Using `test.skip`, `test.fixme`, `test.fail`, and `test.slow`
- Running tests with the configured Chromium project
- Debugging headed tests and viewing the HTML report
- Running tests in GitHub Actions

## Project Structure

- `tests/01_Playwright_Basic/` — test runner basics, page interactions, and context examples
- `tests/02_Test_Annotations/` — annotations, grouped tests, and a TTACart login assignment
- `playwright.config.ts` — test discovery and browser project configuration
- `.github/workflows/playwright.yml` — GitHub Actions workflow

## Getting Started

```bash
npm install
npx playwright install
```

## Test File Naming

Playwright discovers test files named `*.spec.ts` or `*.test.ts` by default. Keep standalone scripts that should not be run by the test runner under other names, such as `03_normal_pw.ts`.

## Running Tests

Run all discovered tests:

```bash
npx playwright test
```

Run one test file in headed mode:

```bash
npx playwright test tests/02_Test_Annotations/03_TTA_ASSIGNMENT.spec.ts --headed
```

Run tests in the Chromium project:

```bash
npx playwright test --project=chromium
```

Open the most recent HTML report:

```bash
npx playwright show-report
```

The TTACart assignment pauses for interactive debugging locally. The pause is skipped when `CI` is set so automated workflow runs can continue.