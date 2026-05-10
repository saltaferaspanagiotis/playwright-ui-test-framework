import { test } from '@playwright/test';
import { OrderPizzaSteps } from '../../services/steps/order-pizza.steps';

test.describe('Order Pizza', { tag: '@order_pizza' }, () => {
  let orderSteps: OrderPizzaSteps;

  test.describe('Page Load', { tag: '@order_pizza_1' }, () => {
    test.beforeEach(async ({ page }) => {
      orderSteps = new OrderPizzaSteps(page);
      await orderSteps.navigateViaLogin();
    });

    test('Order Pizza page loads after successful login with all form controls', async () => {
      await orderSteps.assertPageTitle();
      await orderSteps.assertPageElementsVisible();
    });
  });

  test.describe('Order Actions', { tag: '@order_actions' }, () => {
    test.beforeEach(async ({ page }) => {
      orderSteps = new OrderPizzaSteps(page);
      await orderSteps.navigate();
    });

    test.describe('No Quantity Validation', { tag: '@order_pizza_2' }, () => {
      test('submitting without quantity shows validation dialog', async () => {
        await orderSteps.clickAddToCart();
        await orderSteps.assertQuantityModalVisible();
        await orderSteps.closeQuantityModal();
      });
    });

    test.describe('Add to Cart', { tag: '@order_pizza_3' }, () => {
      test('successfully adding a pizza to cart shows confirmation', async () => {
        await orderSteps.selectSize('Medium');
        await orderSteps.selectFlavor('Pepperoni');
        await orderSteps.selectSauce('Buffalo');
        await orderSteps.checkOnions();
        await orderSteps.setQuantity('3');
        await orderSteps.clickAddToCart();
        await orderSteps.assertPizzaAddedToCart();
      });
    });

    test.describe('Pizza Sizes', { tag: '@order_pizza_4' }, () => {
      test('all pizza size options can be selected', async () => {
        await orderSteps.assertSizeSelected('Large');
        await orderSteps.selectSize('Small');
        await orderSteps.assertSizeSelected('Small');
        await orderSteps.selectSize('Medium');
        await orderSteps.assertSizeSelected('Medium');
        await orderSteps.selectSize('Large');
        await orderSteps.assertSizeSelected('Large');
      });
    });

    test.describe('Pizza Flavors', { tag: '@order_pizza_5' }, () => {
      test('all pizza flavor options can be selected from the dropdown', async () => {
        await orderSteps.selectFlavor('Pepperoni');
        await orderSteps.assertFlavorSelected('Pepperoni');
        await orderSteps.selectFlavor('Supreme');
        await orderSteps.assertFlavorSelected('Supreme');
        await orderSteps.selectFlavor('Veggie Delight');
        await orderSteps.assertFlavorSelected('Veggie Delight');
        await orderSteps.selectFlavor('Cheese');
        await orderSteps.assertFlavorSelected('Cheese');
      });
    });
  });
});
