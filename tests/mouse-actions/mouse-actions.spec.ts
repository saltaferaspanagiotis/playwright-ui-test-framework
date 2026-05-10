import { test } from '@playwright/test';
import { MouseActionsSteps } from '../../services/steps/mouse-actions.steps';

test.describe('Mouse Actions', { tag: '@mouse' },() => {
  let mouseSteps: MouseActionsSteps;

  test.beforeEach(async ({ page }) => {
    mouseSteps = new MouseActionsSteps(page);
    await mouseSteps.navigate();
  });

  test.describe('Single Click', { tag: '@mouse_1' }, () => {
    test('single click in the blue box is detected and displayed', async () => {
      await mouseSteps.assertPageTitle();
      await mouseSteps.assertClickAreaVisible();
      await mouseSteps.singleClick();
      await mouseSteps.assertClickTypeContains('Click');
    });
  });

  test.describe('Double Click', { tag: '@mouse_2' }, () => {
    test('double click in the blue box is detected and displayed', async () => {
      await mouseSteps.assertClickAreaVisible();
      await mouseSteps.doubleClick();
      await mouseSteps.assertClickTypeContains('Double');
    });
  });

  test.describe('Right Click', { tag: '@mouse_3' }, () => {
    test('right-click in the blue box is detected', async () => {
      await mouseSteps.assertClickAreaVisible();
      await mouseSteps.rightClick();
      await mouseSteps.assertClickTypeContains('Right');
    });
  });

  test.describe('Hover Dropdown', { tag: '@mouse_4' }, () => {
    test('mouse hover over Choose Language button reveals dropdown and allows selection', async () => {
      await mouseSteps.hoverOverChooseLanguage();
      await mouseSteps.assertDropdownItemsVisible();
      await mouseSteps.selectLanguageFromDropdown('Java');
      await mouseSteps.assertSelectedLanguage('Java');
    });
  });

  test.describe('Hover Dropdown All Options', { tag: '@mouse_5' }, () => {
    test('hover dropdown allows selecting each language option', async () => {
      await mouseSteps.selectLanguageFromDropdown('Python');
      await mouseSteps.assertSelectedLanguage('Python');
      await mouseSteps.selectLanguageFromDropdown('JavaScript');
      await mouseSteps.assertSelectedLanguage('JavaScript');
    });
  });

  test.describe('Drag and Drop', { tag: '@mouse_6' }, () => {
    test('drag and drop blue box onto green target box', async () => {
      await mouseSteps.assertDragSourceVisible();
      await mouseSteps.assertDropTargetVisible();
      await mouseSteps.dragAndDrop();
      await mouseSteps.assertDropSuccess();
    });
  });
});
