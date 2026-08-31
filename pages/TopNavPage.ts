import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TopNavPage extends BasePage {
  readonly userMenu: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.userMenu = page.locator('.oxd-userdropdown');
    this.logoutButton = page.getByText('Logout');
  }

  async logout() {
    await this.userMenu.click();
    await this.logoutButton.click();
    await this.page.waitForURL(/.*auth\/login/i);
  }
}
