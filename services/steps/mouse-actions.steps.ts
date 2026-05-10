import { Page, expect } from '@playwright/test';
import { MouseActionsPage } from '../pages/mouse-actions.page';

const BASE_URL = 'https://play1.automationcamp.ir';

export class MouseActionsSteps {
  private page: Page;
  private mousePage: MouseActionsPage;

  constructor(page: Page) {
    this.page = page;
    this.mousePage = new MouseActionsPage(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto(`${BASE_URL}/mouse_events.html`);
  }

  async assertPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle('Mouse Actions');
  }

  async assertClickAreaVisible(): Promise<void> {
    await expect(this.mousePage.clickArea()).toBeVisible();
    await expect(this.mousePage.clickArea()).toContainText('Perform mouse operations here');
  }

  async singleClick(): Promise<void> {
    await this.mousePage.clickArea().click();
  }

  async doubleClick(): Promise<void> {
    await this.mousePage.clickArea().dblclick();
  }

  async rightClick(): Promise<void> {
    await this.mousePage.clickArea().click({ button: 'right' });
  }

  async assertClickTypeContains(text: string): Promise<void> {
    await expect(this.mousePage.clickType()).toContainText(text);
  }

  async hoverOverChooseLanguage(): Promise<void> {
    await this.mousePage.hoverButton().hover();
  }

  async assertDropdownItemsVisible(): Promise<void> {
    await expect(this.mousePage.ddJava()).toBeVisible();
    await expect(this.mousePage.ddPython()).toBeVisible();
    await expect(this.mousePage.ddJavascript()).toBeVisible();
  }

  async selectLanguageFromDropdown(language: 'Java' | 'Python' | 'JavaScript'): Promise<void> {
    await this.mousePage.hoverButton().hover();
    const itemLocator = {
      Java: this.mousePage.ddJava(),
      Python: this.mousePage.ddPython(),
      JavaScript: this.mousePage.ddJavascript(),
    }[language];
    await itemLocator.click();
  }

  async assertSelectedLanguage(language: string): Promise<void> {
    await expect(this.mousePage.hoverValidate()).toContainText(language);
  }

  async assertDragSourceVisible(): Promise<void> {
    await expect(this.mousePage.dragSource()).toBeVisible();
  }

  async assertDropTargetVisible(): Promise<void> {
    await expect(this.mousePage.dropTarget()).toBeVisible();
  }

  async dragAndDrop(): Promise<void> {
    await this.mousePage.dragSource().dragTo(this.mousePage.dropTarget());
  }

  async assertDropSuccess(): Promise<void> {
    await expect(this.mousePage.dropTarget()).not.toContainText('Target');
  }
}
