import { Page, expect } from '@playwright/test';
import { FramesPage } from '../pages/frames.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class FramesSteps {
  private page: Page;
  private framesPage: FramesPage;

  constructor(page: Page) {
    this.page = page;
    this.framesPage = new FramesPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/frames.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Frame Interactions');
  }

  async assertFrame1NavLinkVisible(): Promise<void> {
    await expect(this.framesPage.frame1NavLink()).toBeVisible();
  }

  async assertClickMe1ButtonVisible(): Promise<void> {
    await expect(this.framesPage.clickMe1Button()).toBeVisible();
  }

  async assertClickMe2ButtonVisible(): Promise<void> {
    await expect(this.framesPage.clickMe2Button()).toBeVisible();
  }

  async assertClickMe4ButtonVisible(): Promise<void> {
    await expect(this.framesPage.clickMe4Button()).toBeVisible();
  }

  async clickMe1(): Promise<void> {
    await this.framesPage.clickMe1Button().click();
  }

  async clickMe2(): Promise<void> {
    await this.framesPage.clickMe2Button().click();
  }

  async clickMe4(): Promise<void> {
    await this.framesPage.clickMe4Button().click();
  }
}
