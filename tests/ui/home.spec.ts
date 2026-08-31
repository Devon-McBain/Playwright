import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { HomePage } from '../../pages/HomePage';
import { getEnvironmentSpecificData } from '../../data/test-data';

test.describe('OrangeHRM login flow', () => {
  test('@smoke user can log in and sees dashboard', async ({ page }) => {
    const envData = getEnvironmentSpecificData();
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.openLogin();
    await loginPage.login(envData.users.admin.username, envData.users.admin.password);

    await homePage.expectDashboardLoaded();
    await expect(homePage.mainMenu).toBeVisible();
    await expect(page).toHaveURL(/.*dashboard/i);
  });
});
