import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly pageTitle: Locator;
  readonly dashboardHeading: Locator;
  readonly mainMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.oxd-topbar-header-breadcrumb-module');
    this.dashboardHeading = page.locator('h6');
    this.mainMenu = page.locator('.oxd-sidepanel');
  }

  async openHome() {
    await this.open('/');
  }

  async expectDashboardLoaded() {
    await this.pageTitle.waitFor({ state: 'visible' });
    await this.dashboardHeading.waitFor({ state: 'visible' });
  }
}
