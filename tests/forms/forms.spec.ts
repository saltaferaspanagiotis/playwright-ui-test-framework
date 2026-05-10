import { test, expect } from '@playwright/test';
import { FormsSteps } from '../../services/steps/forms.steps';
import path from 'path';

test.describe('Forms', { tag: '@forms' },() => {
  let formsSteps: FormsSteps;

  test.beforeEach(async ({ page }) => {
    formsSteps = new FormsSteps(page);
    await formsSteps.navigate();
  });

  test.describe('Text Input', { tag: '@forms_1' }, () => {
    test('text input for years of experience updates the displayed value', async () => {
      await formsSteps.assertPageTitle();
      await formsSteps.typeExperience('5');
    });
  });

  test.describe('Disabled Checkbox', { tag: '@forms_2' }, () => {
    test('Java checkbox is disabled and cannot be interacted with', async () => {
      await formsSteps.assertJavaCheckboxDisabled();
    });
  });

  test.describe('Checkboxes', { tag: '@forms_3' }, () => {
    test('Python and JavaScript checkboxes can be checked and unchecked', async () => {
      await formsSteps.checkPython();
      await formsSteps.assertPythonChecked();
      await formsSteps.checkJavascript();
      await formsSteps.assertJavascriptChecked();
      await formsSteps.uncheckPython();
      await formsSteps.assertPythonUnchecked();
      await formsSteps.assertJavascriptChecked();
    });
  });

  test.describe('Radio Buttons', { tag: '@forms_4' }, () => {
    test('radio buttons for framework selection work correctly', async () => {
      await formsSteps.selectSeleniumRadio();
      await formsSteps.assertSeleniumSelected();
      await formsSteps.selectProtractorRadio();
      await formsSteps.assertProtractorSelected();
      await formsSteps.assertSeleniumDeselected();
    });
  });

  test.describe('Dropdown', { tag: '@forms_5' }, () => {
    test('Primary Skill dropdown allows selecting different options', async () => {
      await formsSteps.selectToolDropdown('Protractor');
      await formsSteps.assertToolDropdownValue('pro');
      await formsSteps.selectToolDropdown('Cypress');
      await formsSteps.assertToolDropdownValue('cyp');
    });
  });

  test.describe('Listbox', { tag: '@forms_6' }, () => {
    test('Choose Language multi-select listbox allows single and multiple selection', async () => {
      await formsSteps.selectLanguageFromListbox('Java');
      await formsSteps.assertLanguageListboxValue('java');
      await formsSteps.selectMultipleLanguages(['Java', 'TypeScript']);
      await formsSteps.assertLanguageListboxValue('java,typescript');
    });
  });

  test.describe('Textarea', { tag: '@forms_7' }, () => {
    test('Notes textarea accepts multi-line text input', async () => {
      await formsSteps.typeNotes('Line 1\nLine 2\nLine 3');
      await formsSteps.assertNotesValue('Line 1\nLine 2\nLine 3');
    });
  });

  test.describe('Read-Only Textbox', { tag: '@forms_8' }, () => {
    test('read-only textbox cannot be edited', async () => {
      await formsSteps.assertCommonSenseReadOnly();
    });
  });

  test.describe('Checkbox and Slider', { tag: '@forms_9' }, () => {
    test('Speaks German checkbox enables and the fluency slider adjusts', async () => {
      await formsSteps.checkGerman();
      await formsSteps.assertGermanChecked();
      await formsSteps.moveFluencySliderToMax();
      await formsSteps.assertFluencyValue('5');
      await formsSteps.moveFluencySliderToMin();
      await formsSteps.assertFluencyValue('0');
    });
  });

  test.describe('Single File Upload', { tag: '@forms_10' }, () => {
    test('single file upload button accepts one file', async () => {
      const filePath = path.resolve(__dirname, '../../test-data/sample.txt');
      await formsSteps.uploadSingleFile(filePath);
    });
  });

  test.describe('Multiple File Upload', { tag: '@forms_11' }, () => {
    test('multiple file upload button accepts multiple files', async () => {
      const filePath = path.resolve(__dirname, '../../test-data/sample.txt');
      await formsSteps.uploadMultipleFiles([filePath, filePath]);
    });
  });

  test.describe('Download File', { tag: '@forms_12' }, () => {
    test('download file link downloads the sample text file', async ({ page }) => {
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        formsSteps.clickDownloadLink(),
      ]);
      expect(download.suggestedFilename()).toBe('sample_text.txt');
    });
  });

  test.describe('Disabled Input', { tag: '@forms_13' }, () => {
    test('disabled Current Salary textbox cannot be interacted with', async () => {
      await formsSteps.assertSalaryDisabled();
    });
  });

  test.describe('Validation (Empty Form)', { tag: '@forms_14' }, () => {
    test('submitting empty form shows all validation errors', async () => {
      await formsSteps.submitValidationForm();
      await formsSteps.assertCityValidationError();
      await formsSteps.assertStateValidationError();
      await formsSteps.assertZipValidationError();
      await formsSteps.assertTermsValidationError();
    });
  });

  test.describe('Validation (No Terms)', { tag: '@forms_15' }, () => {
    test('submitting without agreeing to terms shows terms validation error', async ({ page }) => {
      await formsSteps.fillValidationForm('Austin', 'TX', '78701');
      await formsSteps.submitValidationForm();
      await formsSteps.assertTermsValidationError();
      await expect(page.locator('#invalid_city')).not.toBeVisible();
      await expect(page.locator('#invalid_state')).not.toBeVisible();
      await expect(page.locator('#invalid_zip')).not.toBeVisible();
    });
  });

  test.describe('Validation (Success)', { tag: '@forms_16' }, () => {
    test('valid form submission with all fields filled and checkbox checked succeeds', async () => {
      await formsSteps.fillValidationForm('New York', 'NY', '10001');
      await formsSteps.checkAgreeTerms();
      await formsSteps.submitValidationForm();
      await formsSteps.assertNoValidationErrors();
    });
  });

  test.describe('Non-English Text Input', { tag: '@forms_17' }, () => {
    test('non-English (Marathi) textbox accepts Unicode input', async () => {
      await formsSteps.typeNonEnglishName('राहुल');
    });
  });

  test.describe('Non-English Checkboxes', { tag: '@forms_18' }, () => {
    test('non-English (Marathi, Gujarati, Punjabi) checkboxes can be checked', async () => {
      await formsSteps.checkMarathi();
      await formsSteps.assertMarathiChecked();
      await formsSteps.checkGujarati();
      await formsSteps.assertGujaratiChecked();
      await formsSteps.checkPunjabi();
      await formsSteps.assertPunjabiChecked();
    });
  });
});
