import { Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

export class LoginSteps {
  private page: Page;
  private loginPage: LoginPage;

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
  }

  async navigate(baseUrl?: string): Promise<void> {
    await this.page.goto(`${baseUrl}/login.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Login');
  }

  async assertPageElementsVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Log in' })).toBeVisible();
    await expect(this.loginPage.username()).toBeVisible();
    await expect(this.loginPage.password()).toBeVisible();
    await expect(this.loginPage.loginButton()).toBeVisible();
    await expect(this.loginPage.rememberMe()).toBeVisible();
    await expect(this.loginPage.registerLink()).toBeVisible();
  }

  async enterUsername(value: string): Promise<void> {
    await this.loginPage.username().fill(value);
  }

  async enterPassword(value: string): Promise<void> {
    await this.loginPage.password().fill(value);
  }

  async clickLogin(): Promise<void> {
    await this.loginPage.loginButton().click();
  }

  async loginWith(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async assertRedirectedToOrderPizza(): Promise<void> {
    await expect(this.page).toHaveURL(/order_submit\.html/);
    await expect(this.page).toHaveTitle('Order Pizza');
  }

  async assertLoginError(): Promise<void> {
    await expect(this.loginPage.message()).toContainText('Incorrect username or password');
  }

  async assertStillOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(/login\.html/);
  }

  async checkRememberMe(): Promise<void> {
    await this.loginPage.rememberMe().check();
  }

  async uncheckRememberMe(): Promise<void> {
    await this.loginPage.rememberMe().uncheck();
  }

  async assertRememberMeChecked(): Promise<void> {
    await expect(this.loginPage.rememberMe()).toBeChecked();
  }

  async assertRememberMeUnchecked(): Promise<void> {
    await expect(this.loginPage.rememberMe()).not.toBeChecked();
  }

  async clickRegisterLink(): Promise<void> {
    await this.loginPage.registerLink().click();
  }

  async assertRedirectedToRegister(): Promise<void> {
    await expect(this.page).toHaveURL(/register\.html/);
  }
}
