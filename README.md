# LearningPlaywright4x

Playwright with TypeScript learning project containing browser automation examples, practice assignments, and test-runner concepts.

## Topics and examples

- Playwright Test, fixtures, assertions, annotations, and test grouping
- Browser, context, page, viewport, locale, and device configuration
- CSS, text, XPath, and role-based locators
- Codegen-generated test examples
- Session storage setup for the VWO dashboard
- A custom TTA HTML reporter with step-level screenshots

## Project structure

- `tests/01_Playwright_Basic/` - Test runner and browser automation basics
- `tests/02_Test_Annotations/` - Annotations and grouped test scenarios
- `tests/03_Playwright_Codegen/` - Codegen examples
- `tests/04_BCP_Browser_BrowserContext_Page/` - Browser, context, page, and device examples
- `tests/05_Locator_Commands/` and `tests/06_PLAYWRIGHT_LOCATORS/` - Navigation and locator practice
- `tests/07_Session_Storage/` - Session storage examples and session setup script
- `tests/08_CustomReporter/` - Examples for the custom reporter
- `tests/TASKS ASSIGNMENTS/` - Practice assignments, including the BrowserStack demo checkout
- `utils/CustomReporter/` - Custom HTML reporter and related helpers
- `utils/ai/` - Optional report analysis helpers
- `docs/IMAGE/` - Documentation images
- `playwright.config.ts` - Chromium project and reporter configuration

## Requirements and setup

Use a supported Node.js LTS release, then install dependencies and Chromium:

```powershell
npm ci
npx playwright install chromium
```

The VWO session setup script requires `VWO_USER` and `VWO_PASS`. Copy `.env-sample` to `.env`, replace the placeholders locally, and generate session state with:

```powershell
Copy-Item .env-sample .env
npm run session:save
```

Do not commit `.env` or `sessionStorage.json`; both are ignored by Git.

## Running tests

Run all discovered Playwright tests:

```powershell
npx playwright test
```

Run the stepwise BrowserStack demo spec:

```powershell
npx playwright test "tests/TASKS ASSIGNMENTS/11_DEC_bstackdemo.spec.ts"
```

The configured TTA reporter writes a timestamped HTML report with step screenshots to `tta-report/`. Open the latest report with:

```powershell
Start-Process .\tta-report\index.html
```

The Playwright HTML report can be opened with:

```powershell
npx playwright show-report
```

The custom and Playwright reports, test results, Allure results, and browser session artifacts are generated locally and excluded from Git.

The interactive annotation assignment and authenticated Wingify dashboard test are excluded from CI because they require a manual pause or locally generated session state. They remain available for local practice.
