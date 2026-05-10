import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class FramesPage {
  constructor(private page: Page) {}

  clickMe1Button(): Locator {
    return this.page
      .frameLocator(selectors.frames.frame1)
      .locator(selectors.frames.clickMe1);
  }

  clickMe2Button(): Locator {
    return this.page
      .frameLocator(selectors.frames.frame1)
      .frameLocator(selectors.frames.frame2)
      .locator(selectors.frames.clickMe2);
  }

  clickMe4Button(): Locator {
    return this.page
      .frameLocator(selectors.frames.frame1)
      .frameLocator(selectors.frames.frame3)
      .frameLocator(selectors.frames.frame4)
      .locator(selectors.frames.clickMe4);
  }

  frame1NavLink(): Locator {
    return this.page
      .frameLocator(selectors.frames.frame1)
      .locator('a:has-text("Frame1")');
  }
}
