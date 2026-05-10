import { test } from '@playwright/test';
import { WaitConditionsSteps } from '../../services/steps/wait-conditions.steps';

test.describe('Wait Conditions', { tag: '@wait_conditions' },() => {
  let waitSteps: WaitConditionsSteps;

  test.beforeEach(async ({ page }) => {
    waitSteps = new WaitConditionsSteps(page);
    await waitSteps.navigate();
  });

  test.describe('Configuration', { tag: '@wait_conditions_1' }, () => {
    test('min and max wait spinners can be configured', async () => {
      await waitSteps.assertDefaultWaitValues();
      await waitSteps.setMinWait('1');
      await waitSteps.assertMinWaitValue('1');
      await waitSteps.setMaxWait('3');
      await waitSteps.assertMaxWaitValue('3');
    });
  });

  test.describe('Wait for Alert', { tag: '@wait_conditions_2' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Show Alert button triggers a JavaScript alert', async () => {
      await waitSteps.clickShowAlertAndAccept();
    });
  });

  test.describe('Wait for Prompt', { tag: '@wait_conditions_3' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Show Prompt button triggers a JavaScript prompt', async () => {
      await waitSteps.clickShowPromptAndAccept('my response');
    });
  });

  test.describe('Wait for Element Visible', { tag: '@wait_conditions_4' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Trigger button reveals hidden button', async () => {
      await waitSteps.clickVisibilityTrigger();
      await waitSteps.assertVisibilityTargetVisible();
    });
  });

  test.describe('Wait for Element Invisible', { tag: '@wait_conditions_5' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Trigger button hides the loading spinner', async () => {
      await waitSteps.assertLoadingSpinnerVisible();
      await waitSteps.clickInvisibilityTrigger();
      await waitSteps.assertInvisibilityTargetHidden();
    });
  });

  test.describe('Wait for Element Enabled', { tag: '@wait_conditions_6' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Trigger button enables a disabled button', async () => {
      await waitSteps.assertEnabledTargetDisabled();
      await waitSteps.clickEnabledTrigger();
      await waitSteps.assertEnabledTargetEnabled();
    });
  });

  test.describe('Wait for Page Title', { tag: '@wait_conditions_7' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Trigger button changes the page title', async () => {
      await waitSteps.assertPageTitle();
      await waitSteps.clickTitleTrigger();
      await waitSteps.assertPageTitleChanged();
    });
  });

  test.describe('Wait for Text/Value Change', { tag: '@wait_conditions_8' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Trigger populates textbox and changes button caption', async () => {
      await waitSteps.clickTextValueTrigger();
      await waitSteps.assertWaitForValueInputNotEmpty();
      await waitSteps.assertWaitForTextButtonChanged();
    });
  });

  test.describe('Wait for Frame', { tag: '@wait_conditions_9' }, () => {
    test.beforeEach(async () => {
      await waitSteps.setMinWait('1');
      await waitSteps.setMaxWait('2');
    });

    test('Trigger button loads an iframe', async () => {
      await waitSteps.clickFrameTrigger();
      await waitSteps.assertFrameAppears();
    });
  });
});
