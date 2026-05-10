import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class KeyboardActionsPage {
  constructor(private page: Page) {}

  textarea(): Locator {
    return this.page.locator(selectors.keyboardActions.textarea);
  }

  metaKey(): Locator {
    return this.page.locator(selectors.keyboardActions.metaKey);
  }

  ctrlKey(): Locator {
    return this.page.locator(selectors.keyboardActions.ctrlKey);
  }

  altKey(): Locator {
    return this.page.locator(selectors.keyboardActions.altKey);
  }

  shiftKey(): Locator {
    return this.page.locator(selectors.keyboardActions.shiftKey);
  }

  keyCode(): Locator {
    return this.page.locator(selectors.keyboardActions.keyCode);
  }

  codeDisplay(): Locator {
    return this.page.locator(selectors.keyboardActions.codeDisplay);
  }
}
