import { test } from '@playwright/test';
import { FramesSteps } from '../../services/steps/frames.steps';

test.describe('Frames', { tag: '@frames' }, () => {
  let framesSteps: FramesSteps;

  test.beforeEach(async ({ page }) => {
    framesSteps = new FramesSteps(page);
    await framesSteps.navigate();
  });

  test.describe('Frame Structure', { tag: '@frames_1' }, () => {
    test('frame structure is accessible: top-level frame contains nested frames', async () => {
      await framesSteps.assertPageTitle();
      await framesSteps.assertFrame1NavLinkVisible();
      await framesSteps.assertClickMe1ButtonVisible();
      await framesSteps.assertClickMe2ButtonVisible();
      await framesSteps.assertClickMe4ButtonVisible();
    });
  });

  test.describe('Frame1 Button', { tag: '@frames_2' }, () => {
    test('Click Me 1 button inside Frame1 is clickable', async () => {
      await framesSteps.assertClickMe1ButtonVisible();
      await framesSteps.clickMe1();
    });
  });

  test.describe('Frame2 Button', { tag: '@frames_3' }, () => {
    test('Click Me 2 button inside nested Frame2 is clickable', async () => {
      await framesSteps.assertClickMe2ButtonVisible();
      await framesSteps.clickMe2();
    });
  });

  test.describe('Frame4 Button', { tag: '@frames_4' }, () => {
    test('Click Me 4 button inside deeply nested Frame4 is clickable', async () => {
      await framesSteps.assertClickMe4ButtonVisible();
      await framesSteps.clickMe4();
    });
  });
});
