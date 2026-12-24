const { test, expect } = require('@playwright/test');

test('GiftMorrow homepage loads successfully', async ({ page }) => {
  const response = await page.goto('https://giftmorrow.com/');

  expect(response.ok()).toBeTruthy();

  await expect(page).toHaveTitle(/GiftMorrow/i);
  await expect(page.locator('body')).toBeVisible();

  await page.screenshot({
    path: 'test-results/homepage.png',
    fullPage: true
  });
});
