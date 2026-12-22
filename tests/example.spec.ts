import { expect, test } from '@playwright/test';

test('Playwright documentation has the expected title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright/);
});
