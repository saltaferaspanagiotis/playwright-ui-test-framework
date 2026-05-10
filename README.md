# Playwright UI Test Framework

Automated UI test framework for [AutomationCamp Playground](https://play1.automationcamp.ir/) built with Playwright and TypeScript.

---

## Getting Started

### Clone the Repository

To get a local copy of this project, run:

```sh
git clone https://github.com/saltaferaspanagiotis/playwright-ui-test-framework.git
cd playwright-ui-test-framework
```


## Tech Stack

| Tool | Version |
|---|---|
| [@playwright/test](https://playwright.dev/) | ^1.58.2 |
| TypeScript | via `tsconfig.json` |
| [@dotenvx/dotenvx](https://dotenvx.com/) | ^1.59.1 |
| Node.js | CommonJS |

---

## Project Structure

```
playwright-ui-test-framework/
├── services/
│   ├── pages/          # Page Object classes (locators)
│   └── steps/          # Step classes (actions + assertions)
├── tests/
│   ├── home/                   # home.spec.ts
│   ├── wait-conditions/        # wait-conditions.spec.ts
│   ├── keyboard-actions/       # keyboard-actions.spec.ts
│   ├── mouse-actions/          # mouse-actions.spec.ts
│   ├── popup-windows/          # popup-windows.spec.ts
│   ├── frames/                 # frames.spec.ts
│   ├── forms/                  # forms.spec.ts
│   ├── register/               # register.spec.ts
│   ├── login/                  # login.spec.ts
│   ├── order-pizza/            # order-pizza.spec.ts
│   └── advanced/               # advanced.spec.ts
├── test-data/          # Static files used in upload tests
├── specs/              # Test plan documents
├── selectors.json      # Centralised CSS/element selectors
├── playwright.config.ts
├── tsconfig.json
└── test.env            # Environment config (dotenvx encrypted)
```

### Architecture

The framework follows a two-layer Page Object Model:

- **Page classes** (`services/pages/`) — expose typed `Locator` methods backed by `selectors.json`
- **Step classes** (`services/steps/`) — consume page classes to compose reusable actions and assertions
- **Spec files** (`tests/`) — call step methods only; contain no raw locators or direct Playwright API calls

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Environment variables

Environment config is managed via `dotenvx`. The default env file is `test.env` in the project root.

The file is loaded automatically at runtime. To use a different environment, set `TEST_ENV` before running:

```bash
TEST_ENV=staging npx playwright test
```

This will load `staging.env` instead.

Required variables:

| Variable | Description |
|---|---|
| `BASE_URL` | Base URL of the application under test |
| `VALID_USERNAME` | Valid login username |
| `VALID_PASSWORD` | Valid login password (can be dotenvx-encrypted) |

---

## Running Tests

### Run all tests

```bash
npx playwright test
```

### Run a specific test by tag

Every test suite has a unique tag matching its file name. Use `--grep` to target it:

```bash
npx playwright test --grep @<tag-name>
```

#### Examples

```bash
npx playwright test --grep "@advanced_1"
```

#### Run an entire section

```bash
npx playwright test --grep "@home"
npx playwright test --grep "@wait_conditions"
npx playwright test --grep "@keyboard"
npx playwright test --grep "@mouse"
npx playwright test --grep "@popup_windows"
npx playwright test --grep "@frames"
npx playwright test --grep "@forms"
npx playwright test --grep "@register"
npx playwright test --grep "@login"
npx playwright test --grep "@order_pizza"
npx playwright test --grep "@advanced"
```

### Run in headed mode

```bash
npx playwright test --headed
```

### Run with Playwright UI

```bash
npx playwright test --ui
```

### View the HTML report

```bash
npx playwright show-report test-results/html
```

---

## Configuration

Key settings in `playwright.config.ts`:

| Setting | Value |
|---|---|
| `testDir` | `./tests/` |
| `fullyParallel` | `true` |
| `retries` | `1` |
| `reporter` | JUnit (`test-results/results.xml`) + HTML (`test-results/html`) |
| `trace` | `on-first-retry` |
| `screenshot` | `on` |
| `headless` | `false` |
| `testIdAttribute` | `data-testid` |
| Browser | Chromium (Desktop Chrome) |

---

## Notes

- **Star rating (Advanced page)** — the rating value is not in the DOM text; it is rendered via a CSS `::after` pseudo-element (`content: "****"`). The framework reads it using `getComputedStyle` via `page.evaluate()` and counts the asterisk characters.
- **Encrypted credentials** — `VALID_PASSWORD` in `test.env` is encrypted with dotenvx. The public key is embedded in the file header. Decryption requires the matching private key at runtime.
- **Selectors** — all element selectors are centralised in `selectors.json` at the project root to make maintenance easier.
