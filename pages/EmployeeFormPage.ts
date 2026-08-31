import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class EmployeeFormPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly createLoginDetailsToggle: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.employeeIdInput = page.locator('input').nth(5);
    this.createLoginDetailsToggle = page.locator('.oxd-switch-wrapper label');
    this.usernameInput = page.locator('input[autocomplete="off"]').first();
    this.passwordInput = page.locator('input[type="password"]').nth(0);
    this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);
    this.saveButton = page.locator('button[type="submit"]');
  }

  async createEmployee(employeeData: {
    firstName: string;
    middleName: string;
    lastName: string;
    employeeId: string;
    username?: string;
    password?: string;
  }) {
    await this.firstNameInput.fill(employeeData.firstName);
    await this.middleNameInput.fill(employeeData.middleName);
    await this.lastNameInput.fill(employeeData.lastName);
    await this.employeeIdInput.fill(employeeData.employeeId);

    if (employeeData.username && employeeData.password) {
      await this.createLoginDetailsToggle.dispatchEvent('click');
      await this.usernameInput.waitFor({ state: 'visible' });
      await this.usernameInput.fill(employeeData.username);
      await this.passwordInput.fill(employeeData.password);
      await this.confirmPasswordInput.fill(employeeData.password);
    }

    await Promise.all([
      this.page.waitForURL(/\/pim\/viewPersonalDetails\/empNumber\//, { timeout: 30000 }),
      this.saveButton.click(),
    ]);
  }
}
