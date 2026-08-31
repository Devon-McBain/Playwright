import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('OrangeHRM API employee listing', () => {
  test('GET /employees returns employee collection data', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLogin();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/.*dashboard/i);

    const response = await page.request.get('/web/index.php/api/v2/pim/employees?limit=10&offset=0');

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('data');
    expect(Array.isArray(body.data)).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
  });
});
