import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class FormsPage {
  constructor(private page: Page) {}

  expInput(): Locator {
    return this.page.locator(selectors.forms.expInput);
  }

  checkJava(): Locator {
    return this.page.locator(selectors.forms.checkJava);
  }

  checkPython(): Locator {
    return this.page.locator(selectors.forms.checkPython);
  }

  checkJavascript(): Locator {
    return this.page.locator(selectors.forms.checkJavascript);
  }

  checkValidate(): Locator {
    return this.page.locator(selectors.forms.checkValidate);
  }

  radSelenium(): Locator {
    return this.page.locator(selectors.forms.radSelenium);
  }

  radProtractor(): Locator {
    return this.page.locator(selectors.forms.radProtractor);
  }

  radValidate(): Locator {
    return this.page.locator(selectors.forms.radValidate);
  }

  selectTool(): Locator {
    return this.page.locator(selectors.forms.selectTool);
  }

  selectToolValidate(): Locator {
    return this.page.locator(selectors.forms.selectToolValidate);
  }

  selectLang(): Locator {
    return this.page.locator(selectors.forms.selectLang);
  }

  selectLangValidate(): Locator {
    return this.page.locator(selectors.forms.selectLangValidate);
  }

  notes(): Locator {
    return this.page.locator(selectors.forms.notes);
  }

  notesValidate(): Locator {
    return this.page.locator(selectors.forms.notesValidate);
  }

  commonSense(): Locator {
    return this.page.locator(selectors.forms.commonSense);
  }

  germanCheckbox(): Locator {
    return this.page.locator(selectors.forms.germanCheckbox);
  }

  germanValidate(): Locator {
    return this.page.locator(selectors.forms.germanValidate);
  }

  fluency(): Locator {
    return this.page.locator(selectors.forms.fluency);
  }

  fluencyValidate(): Locator {
    return this.page.locator(selectors.forms.fluencyValidate);
  }

  uploadCv(): Locator {
    return this.page.locator(selectors.forms.uploadCv);
  }

  uploadFiles(): Locator {
    return this.page.locator(selectors.forms.uploadFiles);
  }

  downloadFile(): Locator {
    return this.page.locator(selectors.forms.downloadFile);
  }

  salary(): Locator {
    return this.page.locator(selectors.forms.salary);
  }

  cityInput(): Locator {
    return this.page.locator(selectors.forms.cityInput);
  }

  stateInput(): Locator {
    return this.page.locator(selectors.forms.stateInput);
  }

  zipInput(): Locator {
    return this.page.locator(selectors.forms.zipInput);
  }

  agreeTerms(): Locator {
    return this.page.locator(selectors.forms.agreeTerms);
  }

  submitForm(): Locator {
    return this.page.locator(selectors.forms.submitForm);
  }

  invalidCity(): Locator {
    return this.page.locator(selectors.forms.invalidCity);
  }

  invalidState(): Locator {
    return this.page.locator(selectors.forms.invalidState);
  }

  invalidZip(): Locator {
    return this.page.locator(selectors.forms.invalidZip);
  }

  invalidTerms(): Locator {
    return this.page.locator(selectors.forms.invalidTerms);
  }

  nonEnglishInput(): Locator {
    return this.page.locator(selectors.forms.nonEnglishInput);
  }

  marathiCheck(): Locator {
    return this.page.locator(selectors.forms.marathiCheck);
  }

  gujaratiCheck(): Locator {
    return this.page.locator(selectors.forms.gujaratiCheck);
  }

  punjabiCheck(): Locator {
    return this.page.locator(selectors.forms.punjabiCheck);
  }

  nonEnglishCheckValidate(): Locator {
    return this.page.locator(selectors.forms.nonEnglishCheckValidate);
  }
}
