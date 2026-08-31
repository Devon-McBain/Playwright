import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('OrangeHRM API employee creation', () => {
  test('POST /employees creates a new employee', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLogin();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/.*dashboard/i);

    const employeeId = `PWA-${Date.now().toString().slice(-6)}`;

    const createResponse = await page.request.post('https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees', {
      data: {
        firstName: 'API',
        middleName: 'Playwright',
        lastName: 'Automation',
        employeeId,
      },
    });

    expect(createResponse.ok()).toBeTruthy();
    expect(createResponse.status()).toBe(200);

    const createdBody = await createResponse.json();
    expect(createdBody).toHaveProperty('data');
    expect(createdBody.data.employeeId).toBe(employeeId);

    const listResponse = await page.request.get('https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees?limit=50&offset=0');
    const listBody = await listResponse.json();
    const createdEmployee = listBody.data.find((employee: { employeeId?: string }) => employee.employeeId === employeeId);

    expect(createdEmployee).toBeTruthy();
  });
});
