import { test } from '@playwright/test';
import { RegisterSteps } from '../../services/steps/register.steps';

test.describe('Register', { tag: '@register' },() => {
  let registerSteps: RegisterSteps;

  test.beforeEach(async ({ page }) => {
    registerSteps = new RegisterSteps(page);
    await registerSteps.navigate();
  });

  test.describe('Page Load', { tag: '@register_1' }, () => {
    test('registration page loads with all required form fields', async () => {
      await registerSteps.assertPageTitle();
      await registerSteps.assertAllFieldsVisible();
    });
  });

  test.describe('Fill Form', { tag: '@register_2' }, () => {
    test('all registration fields can be filled in correctly', async () => {
      await registerSteps.fillRegistrationForm({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'SecurePass123',
        confirmPassword: 'SecurePass123',
      });
      await registerSteps.assertFirstNameValue('John');
      await registerSteps.checkTerms();
      await registerSteps.clickRegisterNow();
    });
  });

  test.describe('Terms Link', { tag: '@register_3' }, () => {
    test('Terms of Use link is clickable', async () => {
      await registerSteps.assertTermsLinkClickable();
    });
  });
});
