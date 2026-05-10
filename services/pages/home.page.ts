import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class HomePage {
  constructor(private page: Page) {}

  mainHeading(): Locator {
    return this.page.locator(selectors.homePage.mainHeading);
  }

  subHeading(): Locator {
    return this.page.locator(selectors.homePage.subHeading);
  }

  homeButton(): Locator {
    return this.page.locator(selectors.homePage.homeButton);
  }

  viewWaitConditionsLink(): Locator {
    return this.page.locator(selectors.homePage.viewWaitConditions);
  }

  viewKeyboardActionsLink(): Locator {
    return this.page.locator(selectors.homePage.viewKeyboardActions);
  }

  viewMouseActionsLink(): Locator {
    return this.page.locator(selectors.homePage.viewMouseActions);
  }

  viewPopupWindowsLink(): Locator {
    return this.page.locator(selectors.homePage.viewPopupWindows);
  }

  viewFramesLink(): Locator {
    return this.page.locator(selectors.homePage.viewFrames);
  }

  viewFormsLink(): Locator {
    return this.page.locator(selectors.homePage.viewForms);
  }

  viewSamplePagesLink(): Locator {
    return this.page.locator(selectors.homePage.viewSamplePages);
  }

  viewAdvancedLink(): Locator {
    return this.page.locator(selectors.homePage.viewAdvanced);
  }
}
