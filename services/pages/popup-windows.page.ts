import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class PopupWindowsPage {
  constructor(private page: Page) {}

  openWindow1Link(): Locator {
    return this.page.locator(selectors.popupWindows.openWindow1);
  }

  openWindow2Link(): Locator {
    return this.page.locator(selectors.popupWindows.openWindow2);
  }
}
