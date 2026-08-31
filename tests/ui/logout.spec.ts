import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { TopNavPage } from '../../pages/TopNavPage';

test.describe('OrangeHRM logout', () => {
  test('user can log out successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const topNavPage = new TopNavPage(page);

    await loginPage.openLogin();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/.*dashboard/i);

    await topNavPage.logout();

    await expect(page).toHaveURL(/.*auth\/login/i);
  });
});
