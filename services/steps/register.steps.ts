import { Page, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class RegisterSteps {
  private page: Page;
  private registerPage: RegisterPage;

  constructor(page: Page) {
    this.page = page;
    this.registerPage = new RegisterPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/register.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Register!');
  }

  async assertAllFieldsVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Register' })).toBeVisible();
    await expect(this.registerPage.firstName()).toBeVisible();
    await expect(this.registerPage.lastName()).toBeVisible();
    await expect(this.registerPage.email()).toBeVisible();
    await expect(this.registerPage.password()).toBeVisible();
    await expect(this.registerPage.confirmPassword()).toBeVisible();
    await expect(this.registerPage.termsCheckbox()).toBeVisible();
    await expect(this.registerPage.registerButton()).toBeVisible();
    await expect(this.registerPage.termsLink()).toBeVisible();
  }

  async fillRegistrationForm(data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }): Promise<void> {
    await this.registerPage.firstName().fill(data.firstName);
    await this.registerPage.lastName().fill(data.lastName);
    await this.registerPage.email().fill(data.email);
    await this.registerPage.password().fill(data.password);
    await this.registerPage.confirmPassword().fill(data.confirmPassword);
  }

  async checkTerms(): Promise<void> {
    await this.registerPage.termsCheckbox().check();
  }

  async clickRegisterNow(): Promise<void> {
    await this.registerPage.registerButton().click();
  }

  async assertFirstNameValue(value: string): Promise<void> {
    await expect(this.registerPage.firstName()).toHaveValue(value);
  }

  async assertTermsLinkClickable(): Promise<void> {
    await expect(this.registerPage.termsLink()).toBeVisible();
    await this.registerPage.termsLink().click();
  }
}
