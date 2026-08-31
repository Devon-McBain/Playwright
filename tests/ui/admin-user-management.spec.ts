import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AdminPage } from '../../pages/AdminPage';

const USERNAME = 'Admin';

test.describe('OrangeHRM admin user management', () => {
  test('admin can search system users', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    await loginPage.openLogin();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/.*dashboard/i);

    await adminPage.openSystemUsers();
    await adminPage.searchUser(USERNAME);

    await expect(adminPage.resultsTable).toBeVisible();
    await expect(page).toHaveURL(/.*admin\/viewSystemUsers/i);
  });
});
