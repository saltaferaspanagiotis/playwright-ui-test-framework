import { test, expect } from '@playwright/test';
import { HomeSteps } from '../../services/steps/home.steps';

test.describe('Home Page', { tag: '@home' }, () => {
  let homeSteps: HomeSteps;

  test.describe('Page Load', { tag: '@home_1' }, () => {
    test.beforeEach(async ({ page }) => {
      homeSteps = new HomeSteps(page);
      await homeSteps.navigate();
    });

    test('home page loads with correct title and heading', async () => {
      await homeSteps.assertPageTitle();
      await homeSteps.assertMainHeadingVisible();
      await homeSteps.assertSubHeadingVisible();
      await homeSteps.assertWhatIsPlaygroundSectionVisible();
      await homeSteps.assertAllFeatureCardsVisible();
    });
  });

  test.describe('Navigation Links', { tag: '@home_2' }, () => {
    test.beforeEach(async ({ page }) => {
      homeSteps = new HomeSteps(page);
      await homeSteps.navigate();
    });

    test('home page navigation links work for all feature pages', async ({ page }) => {
      await homeSteps.clickViewWaitConditions();
      await expect(page).toHaveTitle('Wait Conditions');

      await page.goBack();
      await homeSteps.clickViewKeyboardActions();
      await expect(page).toHaveTitle('Keyboard Actions');

      await page.goBack();
      await homeSteps.clickViewMouseActions();
      await expect(page).toHaveTitle('Mouse Actions');

      await page.goBack();
      await homeSteps.clickViewPopupWindows();
      await expect(page).toHaveTitle('Multiple Windows');

      await page.goBack();
      await homeSteps.clickViewFrames();
      await expect(page).toHaveTitle('Frame Interactions');

      await page.goBack();
      await homeSteps.clickViewForms();
      await expect(page).toHaveTitle('Form Interactions');

      await page.goBack();
      await homeSteps.clickViewSamplePages();
      await expect(page).toHaveTitle('Login');

      await page.goBack();
      await homeSteps.clickViewAdvanced();
      await expect(page).toHaveTitle('Advanced Topics');
    });
  });

  test.describe('Footer Navigation', { tag: '@home_3' }, () => {
    test.beforeEach(async ({ page }) => {
      homeSteps = new HomeSteps(page);
      await page.goto('https://play1.automationcamp.ir/expected_conditions.html');
    });

    test('footer Home button navigates back to home page', async () => {
      await homeSteps.clickHomeButton();
      await homeSteps.assertOnHomePage();
    });
  });
});
