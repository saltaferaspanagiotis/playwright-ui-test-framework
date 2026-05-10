import { test, expect } from '@playwright/test';
import { PopupWindowsSteps } from '../../services/steps/popup-windows.steps';

test.describe('Popup Windows', { tag: '@popup_windows' },() => {
  let popupSteps: PopupWindowsSteps;

  test.beforeEach(async ({ page }) => {
    popupSteps = new PopupWindowsSteps(page);
    await popupSteps.navigate();
  });

  test.describe('Window 1', { tag: '@popup_windows_1' }, () => {
    test('Open New Window 1 opens frame2.html in a new browser tab', async () => {
      await popupSteps.assertPageTitle();
      await popupSteps.assertBothLinksVisible();
      const newPage = await popupSteps.openWindow1AndInteract();
      await popupSteps.assertNewPageTitle(newPage, 'Frame2 (ID=frame2)');
      await popupSteps.clickButtonInNewPage(newPage, 'Click Me 2');
      await popupSteps.closeNewPageAndReturnToOriginal(newPage);
      await popupSteps.assertOriginalPageStillActive();
    });
  });

  test.describe('Window 2', { tag: '@popup_windows_2' }, () => {
    test('Open New Window 2 opens frame4.html in a new browser tab', async () => {
      const newPage = await popupSteps.openWindow2AndInteract();
      await popupSteps.assertNewPageTitle(newPage, 'Frame4 (ID=frame4)');
      await popupSteps.clickButtonInNewPage(newPage, 'Click Me 4');
      await popupSteps.closeNewPageAndReturnToOriginal(newPage);
      await popupSteps.assertOriginalPageStillActive();
    });
  });

  test.describe('Both Windows', { tag: '@popup_windows_3' }, () => {
    test('both popup windows can be opened simultaneously', async ({ page }) => {
      const window1 = await popupSteps.openWindow1AndInteract();
      await popupSteps.assertNewPageTitle(window1, 'Frame2 (ID=frame2)');

      await page.bringToFront();
      const window2 = await popupSteps.openWindow2AndInteract();
      await popupSteps.assertNewPageTitle(window2, 'Frame4 (ID=frame4)');

      expect(page.context().pages().length).toBe(3);

      await window1.bringToFront();
      await expect(window1).toHaveTitle('Frame2 (ID=frame2)');

      await window2.bringToFront();
      await expect(window2).toHaveTitle('Frame4 (ID=frame4)');
    });
  });
});
