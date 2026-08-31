import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { PIMPage } from '../../pages/PIMPage';

const EMPLOYEE_NAME = 'sample';

test.describe('OrangeHRM employee search', () => {
  test('search finds employee records', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const pimPage = new PIMPage(page);

    await loginPage.openLogin();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/.*dashboard/i);

    await pimPage.openEmployeeList();
    await pimPage.searchByName(EMPLOYEE_NAME);

    await expect(pimPage.resultsTable).toBeVisible();
    await expect(page).toHaveURL(/.*pim\/viewEmployeeList/i);
  });
});
