import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class AdvancedPage {
  constructor(private page: Page) {}

  ratingCell(): Locator {
    return this.page.locator(selectors.advanced.ratingCell);
  }

  ratingInput(): Locator {
    return this.page.locator(selectors.advanced.ratingInput);
  }

  checkRatingButton(): Locator {
    return this.page.locator(selectors.advanced.checkRating);
  }

  validateRating(): Locator {
    return this.page.locator(selectors.advanced.validateRating);
  }
}
