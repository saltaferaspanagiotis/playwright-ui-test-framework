# Playwright UI Test Framework

Automated UI test framework for [AutomationCamp Playground](https://play1.automationcamp.ir/) built with Playwright and TypeScript.

---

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
npx playwright test --grep @advanced_1
```

#### Run an entire section

```bash
npx playwright test --grep @home
npx playwright test --grep @wait_conditions
npx playwright test --grep @keyboard
npx playwright test --grep @mouse
npx playwright test --grep @popup_windows
npx playwright test --grep @frames
npx playwright test --grep @forms
npx playwright test --grep @register
npx playwright test --grep @login
npx playwright test --grep @order_pizza
npx playwright test --grep @advanced
```

### Full tag reference

| Tag | Suite | File |
|---|---|---|
| `@home` | All home tests | tests/home/home.spec.ts |
| `@home_1` | Page Load | tests/home/home.spec.ts |
| `@home_2` | Navigation Links | tests/home/home.spec.ts |
| `@home_3` | Footer Navigation | tests/home/home.spec.ts |
| `@wait_conditions` | All wait condition tests | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_1` | Configuration | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_2` | Wait for Alert | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_3` | Wait for Prompt | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_4` | Wait for Element Visible | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_5` | Wait for Element Invisible | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_6` | Wait for Element Enabled | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_7` | Wait for Page Title | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_8` | Wait for Text/Value Change | tests/wait-conditions/wait-conditions.spec.ts |
| `@wait_conditions_9` | Wait for Frame | tests/wait-conditions/wait-conditions.spec.ts |
| `@keyboard` | All keyboard tests | tests/keyboard-actions/keyboard-actions.spec.ts |
| `@keyboard_1` | Normal Keys | tests/keyboard-actions/keyboard-actions.spec.ts |
| `@keyboard_2` | Modifier Keys | tests/keyboard-actions/keyboard-actions.spec.ts |
| `@keyboard_3` | Special Navigation Keys | tests/keyboard-actions/keyboard-actions.spec.ts |
| `@keyboard_4` | Key Combinations | tests/keyboard-actions/keyboard-actions.spec.ts |
| `@mouse` | All mouse tests | tests/mouse-actions/mouse-actions.spec.ts |
| `@mouse_1` | Single Click | tests/mouse-actions/mouse-actions.spec.ts |
| `@mouse_2` | Double Click | tests/mouse-actions/mouse-actions.spec.ts |
| `@mouse_3` | Right Click | tests/mouse-actions/mouse-actions.spec.ts |
| `@mouse_4` | Hover Dropdown | tests/mouse-actions/mouse-actions.spec.ts |
| `@mouse_5` | Hover Dropdown All Options | tests/mouse-actions/mouse-actions.spec.ts |
| `@mouse_6` | Drag and Drop | tests/mouse-actions/mouse-actions.spec.ts |
| `@popup_windows` | All popup window tests | tests/popup-windows/popup-windows.spec.ts |
| `@popup_windows_1` | Window 1 | tests/popup-windows/popup-windows.spec.ts |
| `@popup_windows_2` | Window 2 | tests/popup-windows/popup-windows.spec.ts |
| `@popup_windows_3` | Both Windows | tests/popup-windows/popup-windows.spec.ts |
| `@frames` | All frame tests | tests/frames/frames.spec.ts |
| `@frames_1` | Frame Structure | tests/frames/frames.spec.ts |
| `@frames_2` | Frame1 Button | tests/frames/frames.spec.ts |
| `@frames_3` | Frame2 Button | tests/frames/frames.spec.ts |
| `@frames_4` | Frame4 Button | tests/frames/frames.spec.ts |
| `@forms` | All form tests | tests/forms/forms.spec.ts |
| `@forms_1` | Text Input | tests/forms/forms.spec.ts |
| `@forms_2` | Disabled Checkbox | tests/forms/forms.spec.ts |
| `@forms_3` | Checkboxes | tests/forms/forms.spec.ts |
| `@forms_4` | Radio Buttons | tests/forms/forms.spec.ts |
| `@forms_5` | Dropdown | tests/forms/forms.spec.ts |
| `@forms_6` | Listbox | tests/forms/forms.spec.ts |
| `@forms_7` | Textarea | tests/forms/forms.spec.ts |
| `@forms_8` | Read-Only Textbox | tests/forms/forms.spec.ts |
| `@forms_9` | Checkbox and Slider | tests/forms/forms.spec.ts |
| `@forms_10` | Single File Upload | tests/forms/forms.spec.ts |
| `@forms_11` | Multiple File Upload | tests/forms/forms.spec.ts |
| `@forms_12` | Download File | tests/forms/forms.spec.ts |
| `@forms_13` | Disabled Input | tests/forms/forms.spec.ts |
| `@forms_14` | Validation (Empty Form) | tests/forms/forms.spec.ts |
| `@forms_15` | Validation (No Terms) | tests/forms/forms.spec.ts |
| `@forms_16` | Validation (Success) | tests/forms/forms.spec.ts |
| `@forms_17` | Non-English Text Input | tests/forms/forms.spec.ts |
| `@forms_18` | Non-English Checkboxes | tests/forms/forms.spec.ts |
| `@register` | All register tests | tests/register/register.spec.ts |
| `@register_1` | Page Load | tests/register/register.spec.ts |
| `@register_2` | Fill Form | tests/register/register.spec.ts |
| `@register_3` | Terms Link | tests/register/register.spec.ts |
| `@login` | All login tests | tests/login/login.spec.ts |
| `@login_1` | Page Load | tests/login/login.spec.ts |
| `@login_2` | Empty Credentials | tests/login/login.spec.ts |
| `@login_3` | Invalid Credentials | tests/login/login.spec.ts |
| `@login_4` | Valid Credentials | tests/login/login.spec.ts |
| `@login_5` | Register Link | tests/login/login.spec.ts |
| `@login_6` | Remember Me | tests/login/login.spec.ts |
| `@order_pizza` | All order pizza tests | tests/order-pizza/order-pizza.spec.ts |
| `@order_pizza_1` | Page Load | tests/order-pizza/order-pizza.spec.ts |
| `@order_pizza_2` | Order Actions | tests/order-pizza/order-pizza.spec.ts |
| `@order_pizza_3` | No Quantity Validation | tests/order-pizza/order-pizza.spec.ts |
| `@order_pizza_4` | Add to Cart | tests/order-pizza/order-pizza.spec.ts |
| `@order_pizza_5` | Pizza Sizes | tests/order-pizza/order-pizza.spec.ts |
| `@order_pizza_6` | Pizza Flavors | tests/order-pizza/order-pizza.spec.ts |
| `@advanced` | All advanced tests | tests/advanced/advanced.spec.ts |
| `@advanced_1` | Page Load | tests/advanced/advanced.spec.ts |
| `@advanced_2` | Correct Rating | tests/advanced/advanced.spec.ts |
| `@advanced_3` | Wrong Rating | tests/advanced/advanced.spec.ts |
| `@advanced_4` | Empty Rating | tests/advanced/advanced.spec.ts |
| `@advanced_5` | Dynamic Rating | tests/advanced/advanced.spec.ts |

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
