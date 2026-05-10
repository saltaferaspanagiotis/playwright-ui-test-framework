import { Page, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class HomeSteps {
  private page: Page;
  private homePage: HomePage;

  constructor(page: Page) {
    this.page = page;
    this.homePage = new HomePage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('The Test Automation Playground');
  }

  async assertMainHeadingVisible(): Promise<void> {
    await expect(this.homePage.mainHeading()).toHaveText('The Playground');
  }

  async assertSubHeadingVisible(): Promise<void> {
    await expect(this.homePage.subHeading()).toContainText('Application Under Test');
  }

  async assertWhatIsPlaygroundSectionVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'What is Playground?' })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'To test the Automation' })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'To learn the Automation' })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'To evaluate the Automation' })).toBeVisible();
  }

  async assertAllFeatureCardsVisible(): Promise<void> {
    const cards = [
      'Wait Conditions', 'Keyboard Actions', 'Mouse Actions', 'Popup Windows',
      'Frames', 'Forms', 'Sample Pages', 'Advanced UI Features'
    ];
    for (const card of cards) {
      await expect(this.page.getByRole('heading', { name: card })).toBeVisible();
    }
  }

  async clickViewWaitConditions(): Promise<void> {
    await this.homePage.viewWaitConditionsLink().click();
  }

  async clickViewKeyboardActions(): Promise<void> {
    await this.homePage.viewKeyboardActionsLink().click();
  }

  async clickViewMouseActions(): Promise<void> {
    await this.homePage.viewMouseActionsLink().click();
  }

  async clickViewPopupWindows(): Promise<void> {
    await this.homePage.viewPopupWindowsLink().click();
  }

  async clickViewFrames(): Promise<void> {
    await this.homePage.viewFramesLink().click();
  }

  async clickViewForms(): Promise<void> {
    await this.homePage.viewFormsLink().click();
  }

  async clickViewSamplePages(): Promise<void> {
    await this.homePage.viewSamplePagesLink().click();
  }

  async clickViewAdvanced(): Promise<void> {
    await this.homePage.viewAdvancedLink().click();
  }

  async clickHomeButton(): Promise<void> {
    await this.homePage.homeButton().click();
  }

  async assertOnHomePage(): Promise<void> {
    await expect(this.homePage.mainHeading()).toBeVisible();
  }
}
