import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class WaitConditionsPage {
  constructor(private page: Page) {}

  minWait(): Locator {
    return this.page.locator(selectors.waitConditions.minWait);
  }

  maxWait(): Locator {
    return this.page.locator(selectors.waitConditions.maxWait);
  }

  showAlertButton(): Locator {
    return this.page.locator(selectors.waitConditions.showAlert);
  }

  showPromptButton(): Locator {
    return this.page.locator(selectors.waitConditions.showPrompt);
  }

  visibilityTrigger(): Locator {
    return this.page.locator(selectors.waitConditions.visibilityTrigger);
  }

  visibilityTarget(): Locator {
    return this.page.locator(selectors.waitConditions.visibilityTarget);
  }

  invisibilityTrigger(): Locator {
    return this.page.locator(selectors.waitConditions.invisibilityTrigger);
  }

  invisibilityTarget(): Locator {
    return this.page.locator(selectors.waitConditions.invisibilityTarget);
  }

  enabledTrigger(): Locator {
    return this.page.locator(selectors.waitConditions.enabledTrigger);
  }

  enabledTarget(): Locator {
    return this.page.locator(selectors.waitConditions.enabledTarget);
  }

  titleTrigger(): Locator {
    return this.page.locator(selectors.waitConditions.titleTrigger);
  }

  textValueTrigger(): Locator {
    return this.page.locator(selectors.waitConditions.textValueTrigger);
  }

  waitForValueInput(): Locator {
    return this.page.locator(selectors.waitConditions.waitForValueInput);
  }

  waitForTextButton(): Locator {
    return this.page.locator(selectors.waitConditions.waitForTextButton);
  }

  frameTrigger(): Locator {
    return this.page.locator(selectors.waitConditions.frameTrigger);
  }

  frameContainer(): Locator {
    return this.page.locator(selectors.waitConditions.frameContainer);
  }
}
