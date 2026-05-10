import { Page, expect } from '@playwright/test';
import { WaitConditionsPage } from '../pages/wait-conditions.page';

const BASE_URL = 'https://play1.automationcamp.ir';
const WAIT_TIMEOUT = 10000;

export class WaitConditionsSteps {
  private page: Page;
  private waitPage: WaitConditionsPage;

  constructor(page: Page) {
    this.page = page;
    this.waitPage = new WaitConditionsPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/expected_conditions.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Wait Conditions');
  }

  async assertDefaultWaitValues(): Promise<void> {
    await expect(this.waitPage.minWait()).toHaveValue('2');
    await expect(this.waitPage.maxWait()).toHaveValue('5');
  }

  async setMinWait(value: string): Promise<void> {
    await this.waitPage.minWait().fill(value);
  }

  async setMaxWait(value: string): Promise<void> {
    await this.waitPage.maxWait().fill(value);
  }

  async assertMinWaitValue(value: string): Promise<void> {
    await expect(this.waitPage.minWait()).toHaveValue(value);
  }

  async assertMaxWaitValue(value: string): Promise<void> {
    await expect(this.waitPage.maxWait()).toHaveValue(value);
  }

  async clickShowAlertAndAccept(): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.waitPage.showAlertButton().click();
  }

  async clickShowPromptAndAccept(response = 'test'): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept(response));
    await this.waitPage.showPromptButton().click();
  }

  async clickVisibilityTrigger(): Promise<void> {
    await this.waitPage.visibilityTrigger().click();
  }

  async assertVisibilityTargetVisible(): Promise<void> {
    await expect(this.waitPage.visibilityTarget()).toBeVisible({ timeout: WAIT_TIMEOUT });
  }

  async clickInvisibilityTrigger(): Promise<void> {
    await this.waitPage.invisibilityTrigger().click();
  }

  async assertInvisibilityTargetHidden(): Promise<void> {
    await expect(this.waitPage.invisibilityTarget()).toBeHidden({ timeout: WAIT_TIMEOUT });
  }

  async assertLoadingSpinnerVisible(): Promise<void> {
    await expect(this.waitPage.invisibilityTarget()).toBeVisible();
  }

  async clickEnabledTrigger(): Promise<void> {
    await this.waitPage.enabledTrigger().click();
  }

  async assertEnabledTargetEnabled(): Promise<void> {
    await expect(this.waitPage.enabledTarget()).toBeEnabled({ timeout: WAIT_TIMEOUT });
  }

  async assertEnabledTargetDisabled(): Promise<void> {
    await expect(this.waitPage.enabledTarget()).toBeDisabled();
  }

  async clickTitleTrigger(): Promise<void> {
    await this.waitPage.titleTrigger().click();
  }

  async assertPageTitleChanged(): Promise<void> {
    await expect(this.page).toHaveTitle('My New Title!', { timeout: WAIT_TIMEOUT });
  }

  async clickTextValueTrigger(): Promise<void> {
    await this.waitPage.textValueTrigger().click();
  }

  async assertWaitForValueInputNotEmpty(): Promise<void> {
    await expect(this.waitPage.waitForValueInput()).not.toHaveValue('', { timeout: WAIT_TIMEOUT });
  }

  async assertWaitForTextButtonChanged(): Promise<void> {
    await expect(this.waitPage.waitForTextButton()).not.toContainText('Loading...', { timeout: WAIT_TIMEOUT });
  }

  async clickFrameTrigger(): Promise<void> {
    await this.waitPage.frameTrigger().click();
  }

  async assertFrameAppears(): Promise<void> {
    await expect(this.waitPage.frameContainer().locator('iframe')).toBeVisible({ timeout: WAIT_TIMEOUT });
  }
}
