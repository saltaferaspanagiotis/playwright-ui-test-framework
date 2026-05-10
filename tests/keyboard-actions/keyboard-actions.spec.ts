import { test } from '@playwright/test';
import { KeyboardActionsSteps } from '../../services/steps/keyboard-actions.steps';

test.describe('Keyboard Actions', { tag: '@keyboard' }, () => {
  let keyboardSteps: KeyboardActionsSteps;

  test.beforeEach(async ({ page }) => {
    keyboardSteps = new KeyboardActionsSteps(page);
    await keyboardSteps.navigate();
  });

  test.describe('Normal Keys', { tag: '@keyboard_1' }, () => {
    test('textarea accepts normal alphanumeric key input', async () => {
      await keyboardSteps.assertPageTitle();
      await keyboardSteps.assertTextareaVisible();
      await keyboardSteps.typeInTextarea('Hello World 123');
      await keyboardSteps.assertTextareaValue('Hello World 123');
      await keyboardSteps.assertKeyCodeDisplayContains('3');
    });
  });

  test.describe('Modifier Keys', { tag: '@keyboard_2' }, () => {
    test('modifier keys are detected and displayed', async () => {
      await keyboardSteps.assertModifierKeySectionVisible();
      await keyboardSteps.pressKeyInTextarea('Shift');
      await keyboardSteps.assertShiftKeyActive();
      await keyboardSteps.pressKeyInTextarea('Control');
      await keyboardSteps.assertCtrlKeyActive();
    });
  });

  test.describe('Special Navigation Keys', { tag: '@keyboard_3' }, () => {
    test('special navigation keys update the key code display', async () => {
      await keyboardSteps.pressKeyInTextarea('Home');
      await keyboardSteps.assertKeyCodeDisplayContains('Home');
      await keyboardSteps.pressKeyInTextarea('End');
      await keyboardSteps.assertKeyCodeDisplayContains('End');
      await keyboardSteps.pressKeyInTextarea('PageDown');
      await keyboardSteps.assertKeyCodeDisplayContains('PageDown');
      await keyboardSteps.pressKeyInTextarea('ArrowDown');
      await keyboardSteps.assertKeyCodeDisplayContains('ArrowDown');
    });
  });

  test.describe('Key Combinations', { tag: '@keyboard_4' }, () => {
    test('key combinations (Ctrl+A) are captured', async () => {
      await keyboardSteps.pressKeyComboInTextarea('Control+A');
      await keyboardSteps.assertCtrlKeyActive();
      await keyboardSteps.assertKeyCodeDisplayContains('A');
    });
  });
});
