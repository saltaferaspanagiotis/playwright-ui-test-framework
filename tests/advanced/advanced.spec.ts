import { test } from '@playwright/test';
import { AdvancedSteps } from '../../services/steps/advanced.steps';

test.describe('Advanced', { tag: '@advanced' }, () => {
  let advancedSteps: AdvancedSteps;

  test.beforeEach(async ({ page }) => {
    advancedSteps = new AdvancedSteps(page);
    await advancedSteps.navigate();
  });

  test.describe('Page Load', { tag: '@advanced_1' }, () => {
    test('advanced page loads with Challenge 1 table and input', async () => {
      await advancedSteps.assertPageTitle();
      await advancedSteps.assertPageElementsVisible();
    });
  });

  test.describe('Correct Rating', { tag: '@advanced_2' }, () => {
    test('reading the table rating and entering it correctly shows Well done! message', async () => {
      await advancedSteps.submitCorrectRating();
      await advancedSteps.assertWellDoneMessage();
    });
  });

  test.describe('Wrong Rating', { tag: '@advanced_3' }, () => {
    test('entering an incorrect rating shows Try Again! message', async () => {
      await advancedSteps.submitWrongRating('@@@@@@');
      await advancedSteps.assertTryAgainMessage();
    });
  });

  test.describe('Empty Rating', { tag: '@advanced_4' }, () => {
    test('entering empty value and clicking Check Rating shows Try Again!', async () => {
      await advancedSteps.clickCheckRating();
      await advancedSteps.assertTryAgainMessage();
    });
  });

  test.describe('Dynamic Rating', { tag: '@advanced_5' }, () => {
    test('star rating is dynamic: reading and submitting the new value after reload shows Well done!', async ({ page }) => {
      const ratingBefore = await advancedSteps.readRatingFromTable();
      await page.reload();
      await advancedSteps.submitCorrectRating();
      await advancedSteps.assertWellDoneMessage();
      const ratingAfter = await advancedSteps.readRatingFromTable();
      console.log(`Rating before reload: ${ratingBefore}, after reload: ${ratingAfter}`);
    });
  });
});
