import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PIMPage extends BasePage {
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly resultsTable: Locator;
  readonly employeeRows: Locator;
  readonly noRecordsText: Locator;

  constructor(page: Page) {
    super(page);
    this.employeeNameInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.employeeIdInput = page.locator('input[placeholder="Type for hints..."]').nth(1);
    this.searchButton = page.locator('button:has-text("Search")').first();
    this.resultsTable = page.locator('.oxd-table');
    this.employeeRows = page.locator('.oxd-table-card');
    this.noRecordsText = page.locator('.orangehrm-horizontal-padding');
  }

  async openEmployeeList() {
    await this.open('/web/index.php/pim/viewEmployeeList');
    await this.resultsTable.waitFor({ state: 'visible' });
  }

  async searchByName(name: string) {
    await this.employeeNameInput.fill(name);
    await this.searchButton.click();
  }

  async searchByEmployeeId(employeeId: string) {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
  }
}
