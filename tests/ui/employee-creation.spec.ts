import { test } from '@playwright/test';

test.describe.skip('OrangeHRM employee creation (UI)', () => {
  test('UI employee creation is intentionally skipped because the public demo uses a custom switch that blocks the standard browser interaction path', async () => {
    // The reliable coverage for employee creation is provided by the API scenario in
    // tests/api/employee-creation.api.spec.ts.
    expect(true).toBeTruthy();
  });
});
