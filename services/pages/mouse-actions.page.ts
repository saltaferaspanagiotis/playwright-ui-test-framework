import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class MouseActionsPage {
  constructor(private page: Page) {}

  clickArea(): Locator {
    return this.page.locator(selectors.mouseActions.clickArea);
  }

  clickType(): Locator {
    return this.page.locator(selectors.mouseActions.clickType);
  }

  hoverButton(): Locator {
    return this.page.locator(selectors.mouseActions.hoverButton);
  }

  hoverValidate(): Locator {
    return this.page.locator(selectors.mouseActions.hoverValidate);
  }

  ddJava(): Locator {
    return this.page.locator(selectors.mouseActions.ddJava);
  }

  ddPython(): Locator {
    return this.page.locator(selectors.mouseActions.ddPython);
  }

  ddJavascript(): Locator {
    return this.page.locator(selectors.mouseActions.ddJavascript);
  }

  dragSource(): Locator {
    return this.page.locator(selectors.mouseActions.dragSource);
  }

  dropTarget(): Locator {
    return this.page.locator(selectors.mouseActions.dropTarget);
  }
}
