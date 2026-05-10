import { Page, expect } from '@playwright/test';
import { OrderPizzaPage } from '../pages/order-pizza.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class OrderPizzaSteps {
  private page: Page;
  private orderPage: OrderPizzaPage;

  constructor(page: Page) {
    this.page = page;
    this.orderPage = new OrderPizzaPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/order_submit.html`);
  }

  async navigateViaLogin(): Promise<void> {
    await this.page.goto(`${BASE_URL}/login.html`);
    await this.page.locator('#user').fill('admin');
    await this.page.locator('#password').fill('admin');
    await this.page.locator('#login').click();
    await expect(this.page).toHaveURL(/order_submit\.html/);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Order Pizza');
  }

  async assertPageElementsVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: "Dinesh's Pizza House" })).toBeVisible();
    await expect(this.orderPage.radLarge()).toBeChecked();
    await expect(this.orderPage.selectFlavor()).toBeVisible();
    await expect(this.orderPage.radMarinara()).toBeChecked();
    await expect(this.orderPage.tomatoes()).toBeChecked();
    await expect(this.orderPage.quantity()).toBeVisible();
    await expect(this.orderPage.addToCart()).toBeVisible();
  }

  async selectSize(size: 'Large' | 'Medium' | 'Small'): Promise<void> {
    const radio = { Large: this.orderPage.radLarge(), Medium: this.orderPage.radMedium(), Small: this.orderPage.radSmall() }[size];
    await radio.check();
  }

  async assertSizeSelected(size: 'Large' | 'Medium' | 'Small'): Promise<void> {
    const radio = { Large: this.orderPage.radLarge(), Medium: this.orderPage.radMedium(), Small: this.orderPage.radSmall() }[size];
    await expect(radio).toBeChecked();
  }

  async selectFlavor(flavor: string): Promise<void> {
    await this.orderPage.selectFlavor().selectOption(flavor);
  }

  async assertFlavorSelected(flavor: string): Promise<void> {
    await expect(this.orderPage.selectFlavor()).toHaveValue(flavor);
  }

  async selectSauce(sauce: 'Marinara' | 'Buffalo' | 'Barbeque'): Promise<void> {
    const radio = { Marinara: this.orderPage.radMarinara(), Buffalo: this.orderPage.radBuffalo(), Barbeque: this.orderPage.radBarbeque() }[sauce];
    await radio.check();
  }

  async checkOnions(): Promise<void> {
    await this.orderPage.onions().check();
  }

  async setQuantity(value: string): Promise<void> {
    await this.orderPage.quantity().fill(value);
  }

  async clickAddToCart(): Promise<void> {
    await this.orderPage.addToCart().click();
  }

  async assertQuantityModalVisible(): Promise<void> {
    await expect(this.orderPage.quantityModal()).toBeVisible();
    await expect(this.orderPage.quantityModal()).toContainText('Quantity must be 1 or more!');
  }

  async closeQuantityModal(): Promise<void> {
    await this.orderPage.quantityModalClose().click();
    await expect(this.orderPage.quantityModal()).not.toBeVisible();
  }

  async assertPizzaAddedToCart(): Promise<void> {
    await expect(this.orderPage.addedMessage()).toBeVisible({ timeout: 15000 });
    await expect(this.orderPage.addedMessage()).toContainText('Pizza added to the cart!');
  }
}
