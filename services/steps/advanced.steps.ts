import { Page, expect } from '@playwright/test';
import { AdvancedPage } from '../pages/advanced.page';
import selectors from '../../selectors.json';

const BASE_URL = 'https://play1.automationcamp.ir';

export class AdvancedSteps {
  private page: Page;
  private advancedPage: AdvancedPage;

  constructor(page: Page) {
    this.page = page;
    this.advancedPage = new AdvancedPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/advanced.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Advanced Topics');
  }

  async assertPageElementsVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Challenge 1' })).toBeVisible();
    await expect(this.advancedPage.ratingCell()).toBeVisible();
    await expect(this.advancedPage.ratingInput()).toBeVisible();
    await expect(this.advancedPage.checkRatingButton()).toBeVisible();
  }

  async readRatingFromTable(): Promise<string> {
    const selector = selectors.advanced.ratingCell;
    const rating = await this.page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return '';
      const content = window.getComputedStyle(el, '::after').getPropertyValue('content');
      // content is a quoted string like '"****"' — count the asterisks
      return content.substring(1, content.length - 1); // remove the surrounding quotes
    }, selector);
    return rating;
  }

  async enterRating(rating: string): Promise<void> {
    await this.advancedPage.ratingInput().fill(rating);
  }

  async clickCheckRating(): Promise<void> {
    await this.advancedPage.checkRatingButton().click();
  }

  async assertWellDoneMessage(): Promise<void> {
    await expect(this.advancedPage.validateRating()).toContainText('Well done!');
  }

  async assertTryAgainMessage(): Promise<void> {
    await expect(this.advancedPage.validateRating()).toContainText('Try Again!');
  }

  async submitCorrectRating(): Promise<void> {
    const rating = await this.readRatingFromTable();
    await this.enterRating(rating.trim());
    await this.clickCheckRating();
  }

  async submitWrongRating(wrongRating: string): Promise<void> {
    await this.enterRating(wrongRating);
    await this.clickCheckRating();
  }
}
