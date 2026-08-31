import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  readonly usernameInput: Locator;
  readonly searchButton: Locator;
  readonly resultsTable: Locator;
  readonly userRows: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.searchButton = page.locator('button:has-text("Search")').first();
    this.resultsTable = page.locator('.oxd-table');
    this.userRows = page.locator('.oxd-table-card');
    this.addButton = page.locator('button:has-text("Add")');
  }

  async openSystemUsers() {
    await this.open('/web/index.php/admin/viewSystemUsers');
    await this.resultsTable.waitFor({ state: 'visible' });
  }

  async searchUser(username: string) {
    await this.usernameInput.fill(username);
    await this.searchButton.click();
  }
}
