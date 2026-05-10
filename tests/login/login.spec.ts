import { test } from '@playwright/test';
import { LoginSteps } from '../../services/steps/login.steps';

test.describe('Login', { tag: '@login' }, () => {
  let loginSteps: LoginSteps;

  test.beforeEach(async ({ page }) => {
    loginSteps = new LoginSteps(page);
    await loginSteps.navigate(process.env.BASE_URL);
  });

  test.describe('Page Load', { tag: '@login_1' }, () => {
    test('login page loads with correct elements', async () => {
      await loginSteps.assertPageTitle();
      await loginSteps.assertPageElementsVisible();
    });
  });

  test.describe('Empty Credentials', { tag: '@login_2' }, () => {
    test('empty credentials show no redirect', async () => {
      await loginSteps.clickLogin();
      await loginSteps.assertStillOnLoginPage();
    });
  });

  test.describe('Invalid Credentials', { tag: '@login_3' }, () => {
    test('invalid credentials show error message', async () => {
      await loginSteps.loginWith('wronguser', 'wrongpass');
      await loginSteps.assertLoginError();
      await loginSteps.assertStillOnLoginPage();
    });
  });

  test.describe('Valid Credentials', { tag: '@login_4' }, () => {
    test('valid credentials redirect to Order Pizza page', async () => {
      await loginSteps.loginWith(process.env.VALID_USERNAME, process.env.VALID_PASSWORD);
      await loginSteps.assertRedirectedToOrderPizza();
    });
  });

  test.describe('Register Link', { tag: '@login_5' }, () => {
    test('Register link navigates to the registration page', async () => {
      await loginSteps.clickRegisterLink();
      await loginSteps.assertRedirectedToRegister();
    });
  });

  test.describe('Remember Me', { tag: '@login_6' }, () => {
    test('Remember me checkbox can be checked and unchecked', async () => {
      await loginSteps.assertRememberMeUnchecked();
      await loginSteps.checkRememberMe();
      await loginSteps.assertRememberMeChecked();
      await loginSteps.uncheckRememberMe();
      await loginSteps.assertRememberMeUnchecked();
    });
  });
});
