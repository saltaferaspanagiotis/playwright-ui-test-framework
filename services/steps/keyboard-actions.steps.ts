import { Page, expect } from '@playwright/test';
import { KeyboardActionsPage } from '../pages/keyboard-actions.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class KeyboardActionsSteps {
  private page: Page;
  private keyboardPage: KeyboardActionsPage;

  constructor(page: Page) {
    this.page = page;
    this.keyboardPage = new KeyboardActionsPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/keyboard_events.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Keyboard Actions');
  }

  async assertTextareaVisible(): Promise<void> {
    await expect(this.keyboardPage.textarea()).toBeVisible();
  }

  async typeInTextarea(text: string): Promise<void> {
    await this.keyboardPage.textarea().click();
    await this.keyboardPage.textarea().pressSequentially(text);
  }

  async assertTextareaValue(text: string): Promise<void> {
    await expect(this.keyboardPage.textarea()).toHaveValue(text);
  }

  async assertKeyCodeDisplayContains(key: string): Promise<void> {
    await expect(this.keyboardPage.keyCode()).toContainText(key);
  }

  async pressKeyInTextarea(key: string): Promise<void> {
    await this.keyboardPage.textarea().click();
    await this.page.keyboard.press(key);
  }

  async assertShiftKeyActive(): Promise<void> {
    await expect(this.keyboardPage.shiftKey()).toHaveCSS('background-color', 'rgb(63, 182, 24)');
  }

  async assertCtrlKeyActive(): Promise<void> {
    await expect(this.keyboardPage.ctrlKey()).toHaveCSS('background-color', 'rgb(63, 182, 24)');
  }

  async assertModifierKeySectionVisible(): Promise<void> {
    await expect(this.page.getByText('Modifier key Status:')).toBeVisible();
  }

  async pressKeyComboInTextarea(key: string): Promise<void> {
    await this.keyboardPage.textarea().click();
    await this.keyboardPage.textarea().fill('some text');
    await this.page.keyboard.press(key);
  }
}
