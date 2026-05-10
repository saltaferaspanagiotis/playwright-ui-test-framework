import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class LoginPage {
  constructor(private page: Page) {}

  username(): Locator {
    return this.page.locator(selectors.login.username);
  }

  password(): Locator {
    return this.page.locator(selectors.login.password);
  }

  loginButton(): Locator {
    return this.page.locator(selectors.login.loginButton);
  }

  message(): Locator {
    return this.page.locator(selectors.login.message);
  }

  rememberMe(): Locator {
    return this.page.locator(selectors.login.rememberMe);
  }

  registerLink(): Locator {
    return this.page.locator(selectors.login.registerLink);
  }
}
