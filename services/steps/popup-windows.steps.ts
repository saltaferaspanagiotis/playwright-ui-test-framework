import { Page, expect } from '@playwright/test';
import { PopupWindowsPage } from '../pages/popup-windows.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class PopupWindowsSteps {
  private page: Page;
  private popupPage: PopupWindowsPage;

  constructor(page: Page) {
    this.page = page;
    this.popupPage = new PopupWindowsPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/multi_window.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Multiple Windows');
  }

  async assertBothLinksVisible(): Promise<void> {
    await expect(this.popupPage.openWindow1Link()).toBeVisible();
    await expect(this.popupPage.openWindow2Link()).toBeVisible();
  }

  async openWindow1AndInteract(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.popupPage.openWindow1Link().click(),
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  async openWindow2AndInteract(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.popupPage.openWindow2Link().click(),
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  async assertNewPageTitle(newPage: Page, title: string): Promise<void> {
    await expect(newPage).toHaveTitle(title);
  }

  async clickButtonInNewPage(newPage: Page, buttonText: string): Promise<void> {
    await newPage.getByRole('button', { name: buttonText }).click();
  }

  async closeNewPageAndReturnToOriginal(newPage: Page): Promise<void> {
    await newPage.close();
    await this.page.bringToFront();
  }

  async assertOriginalPageStillActive(): Promise<void> {
    await expect(this.page).toHaveTitle('Multiple Windows');
  }
}
