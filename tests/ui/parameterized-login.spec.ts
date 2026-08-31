import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

for (const { username, password, expected } of [
  { username: 'Admin', password: 'admin123', expected: true },
  { username: 'Admin', password: 'wrong-password', expected: false },
  { username: 'WrongUser', password: 'admin123', expected: false },
]) {
  test(`login scenario: ${username} / ${password.slice(0, 4)}... => ${expected ? 'success' : 'failure'}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLogin();
    await loginPage.login(username, password);

    if (expected) {
      await page.waitForURL(/.*dashboard/i);
      await expect(page).toHaveURL(/.*dashboard/i);
    } else {
      await expect(loginPage.errorMessage).toContainText(/invalid credentials|credentials/i);
      await expect(page).toHaveURL(/.*auth\/login/i);
    }
  });
}
