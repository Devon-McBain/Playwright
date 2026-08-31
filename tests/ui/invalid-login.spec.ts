import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('OrangeHRM login validation', () => {
  test('invalid credentials show an error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLogin();
    await loginPage.login('Admin', 'wrong-password');

    await expect(loginPage.errorMessage).toContainText(/invalid credentials/i);
    await expect(page).toHaveURL(/.*auth\/login/i);
  });
});
