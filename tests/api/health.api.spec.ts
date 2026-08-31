import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('OrangeHRM API checks', () => {
  test('GET /employees returns success when authenticated', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLogin();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/.*dashboard/i);

    const response = await page.request.get('/web/index.php/api/v2/pim/employees?limit=1&offset=0');
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(500);
  });
});
