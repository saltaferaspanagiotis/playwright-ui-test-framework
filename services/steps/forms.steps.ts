import { Page, expect } from '@playwright/test';
import { FormsPage } from '../pages/forms.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class FormsSteps {
  private page: Page;
  private formsPage: FormsPage;

  constructor(page: Page) {
    this.page = page;
    this.formsPage = new FormsPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/forms.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Form Interactions');
  }

  async typeExperience(value: string): Promise<void> {
    await this.formsPage.expInput().fill(value);
  }

  async assertJavaCheckboxDisabled(): Promise<void> {
    await expect(this.formsPage.checkJava()).toBeDisabled();
  }

  async checkPython(): Promise<void> {
    await this.formsPage.checkPython().check();
  }

  async uncheckPython(): Promise<void> {
    await this.formsPage.checkPython().uncheck();
  }

  async checkJavascript(): Promise<void> {
    await this.formsPage.checkJavascript().check();
  }

  async assertPythonChecked(): Promise<void> {
    await expect(this.formsPage.checkPython()).toBeChecked();
  }

  async assertJavascriptChecked(): Promise<void> {
    await expect(this.formsPage.checkJavascript()).toBeChecked();
  }

  async assertPythonUnchecked(): Promise<void> {
    await expect(this.formsPage.checkPython()).not.toBeChecked();
  }

  async selectSeleniumRadio(): Promise<void> {
    await this.formsPage.radSelenium().check();
  }

  async selectProtractorRadio(): Promise<void> {
    await this.formsPage.radProtractor().check();
  }

  async assertSeleniumSelected(): Promise<void> {
    await expect(this.formsPage.radSelenium()).toBeChecked();
  }

  async assertProtractorSelected(): Promise<void> {
    await expect(this.formsPage.radProtractor()).toBeChecked();
  }

  async assertSeleniumDeselected(): Promise<void> {
    await expect(this.formsPage.radSelenium()).not.toBeChecked();
  }

  async selectToolDropdown(value: string): Promise<void> {
    await this.formsPage.selectTool().selectOption(value);
  }

  async assertToolDropdownValue(value: string): Promise<void> {
    await expect(this.formsPage.selectToolValidate()).toContainText(value);
  }

  async selectLanguageFromListbox(value: string): Promise<void> {
    await this.formsPage.selectLang().selectOption(value);
  }

  async selectMultipleLanguages(values: string[]): Promise<void> {
    await this.formsPage.selectLang().selectOption(values);
  }

  async assertLanguageListboxValue(value: string): Promise<void> {
    await expect(this.formsPage.selectLangValidate()).toContainText(value);
  }

  async typeNotes(text: string): Promise<void> {
    await this.formsPage.notes().fill(text);
  }

  async assertNotesValue(text: string): Promise<void> {
    await expect(this.formsPage.notes()).toHaveValue(text);
  }

  async assertCommonSenseReadOnly(): Promise<void> {
    await expect(this.formsPage.commonSense()).toHaveAttribute('readonly');
  }

  async checkGerman(): Promise<void> {
    await this.formsPage.germanCheckbox().check();
  }

  async assertGermanChecked(): Promise<void> {
    await expect(this.formsPage.germanCheckbox()).toBeChecked();
  }

  async moveFluencySliderToMax(): Promise<void> {
    await this.formsPage.fluency().fill('5');
  }

  async moveFluencySliderToMin(): Promise<void> {
    await this.formsPage.fluency().fill('0');
  }

  async assertFluencyValue(value: string): Promise<void> {
    await expect(this.formsPage.fluencyValidate()).toContainText(value);
  }

  async uploadSingleFile(filePath: string): Promise<void> {
    await this.formsPage.uploadCv().setInputFiles(filePath);
  }

  async uploadMultipleFiles(filePaths: string[]): Promise<void> {
    await this.formsPage.uploadFiles().setInputFiles(filePaths);
  }

  async clickDownloadLink(): Promise<void> {
    await this.formsPage.downloadFile().click();
  }

  async assertSalaryDisabled(): Promise<void> {
    await expect(this.formsPage.salary()).toBeDisabled();
  }

  async fillValidationForm(city: string, state: string, zip: string): Promise<void> {
    await this.formsPage.cityInput().fill(city);
    await this.formsPage.stateInput().fill(state);
    await this.formsPage.zipInput().fill(zip);
  }

  async checkAgreeTerms(): Promise<void> {
    await this.formsPage.agreeTerms().check();
  }

  async submitValidationForm(): Promise<void> {
    await this.formsPage.submitForm().click();
  }

  async assertCityValidationError(): Promise<void> {
    await expect(this.formsPage.invalidCity()).toBeVisible();
  }

  async assertStateValidationError(): Promise<void> {
    await expect(this.formsPage.invalidState()).toBeVisible();
  }

  async assertZipValidationError(): Promise<void> {
    await expect(this.formsPage.invalidZip()).toBeVisible();
  }

  async assertTermsValidationError(): Promise<void> {
    await expect(this.formsPage.invalidTerms()).toBeVisible();
  }

  async assertNoValidationErrors(): Promise<void> {
    await expect(this.formsPage.invalidCity()).not.toBeVisible();
    await expect(this.formsPage.invalidState()).not.toBeVisible();
    await expect(this.formsPage.invalidZip()).not.toBeVisible();
    await expect(this.formsPage.invalidTerms()).not.toBeVisible();
  }

  async typeNonEnglishName(name: string): Promise<void> {
    await this.formsPage.nonEnglishInput().fill(name);
  }

  async checkMarathi(): Promise<void> {
    await this.formsPage.marathiCheck().check();
  }

  async checkGujarati(): Promise<void> {
    await this.formsPage.gujaratiCheck().check();
  }

  async checkPunjabi(): Promise<void> {
    await this.formsPage.punjabiCheck().check();
  }

  async assertMarathiChecked(): Promise<void> {
    await expect(this.formsPage.marathiCheck()).toBeChecked();
  }

  async assertGujaratiChecked(): Promise<void> {
    await expect(this.formsPage.gujaratiCheck()).toBeChecked();
  }

  async assertPunjabiChecked(): Promise<void> {
    await expect(this.formsPage.punjabiCheck()).toBeChecked();
  }
}
