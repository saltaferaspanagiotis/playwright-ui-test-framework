import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class RegisterPage {
  constructor(private page: Page) {}

  firstName(): Locator {
    return this.page.locator(selectors.register.firstName);
  }

  lastName(): Locator {
    return this.page.locator(selectors.register.lastName);
  }

  email(): Locator {
    return this.page.locator(selectors.register.email);
  }

  password(): Locator {
    return this.page.locator(selectors.register.password);
  }

  confirmPassword(): Locator {
    return this.page.locator(selectors.register.confirmPassword);
  }

  termsCheckbox(): Locator {
    return this.page.locator(selectors.register.termsCheckbox);
  }

  termsLink(): Locator {
    return this.page.locator(selectors.register.termsLink);
  }

  registerButton(): Locator {
    return this.page.locator(selectors.register.registerButton);
  }

  message(): Locator {
    return this.page.locator(selectors.register.message);
  }
}
