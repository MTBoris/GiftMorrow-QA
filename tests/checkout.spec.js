const { test, expect } = require('@playwright/test');

test('GiftMorrow - Checkout validation', async ({ page }) => {
  test.skip(process.env.ALLOW_LIVE_CHECKOUT !== '1', 'Live checkout requires explicit authorization');
  test.setTimeout(120000);

  await page.goto('https://giftmorrow.com/');

  await page.getByRole('link', { name: 'Create their moment →' }).click();
  await page.getByRole('button', { name: 'Beginnings · hope ·' }).click();
  await page.getByRole('button', { name: 'Continue →' }).click();

  await page.getByRole('textbox', { name: 'Place, landmark, address or' }).fill('Miami FL');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Miami, FL, United States of' }).click();
  await page.getByRole('button', { name: 'Continue →' }).click();

  await page.getByRole('textbox', { name: 'Recipient name' }).fill('QA Test');
  await page.getByRole('textbox', { name: 'From' }).fill('QA Test');
  await page.getByRole('textbox', { name: 'Personal message optional' }).fill('Automated QA test');

  await expect(page.getByRole('textbox', { name: 'Recipient name' })).toHaveValue('QA Test');

  await page.getByRole('button', { name: 'Continue →' }).click();
  await page.getByRole('button', { name: 'Continue →' }).click();

  const checkout = page.getByRole('button', { name: /Continue to secure checkout/ });

  await expect(checkout).toBeVisible();
  await expect(checkout).toContainText('$19.95');

  await checkout.click();

  await expect(page.getByText('Please tick this box to continue', { exact: true }).first()).toBeVisible();
  await expect(page).toHaveURL(/giftmorrow\.com\/create/);

  const checkboxes = page.getByRole('checkbox');

  await expect(checkboxes).toHaveCount(2);
  await checkboxes.nth(0).check();
  await checkboxes.nth(1).check();

  await checkout.click();

  await expect(page).toHaveURL(/^https:\/\/checkout\.stripe\.com\//, { timeout: 30000 });

  await expect(page.getByText('GiftMorrow — The Next Sunrise', { exact: true }).first()).toBeVisible({ timeout: 30000 });
  await expect(page.getByText('$19.95', { exact: true }).first()).toBeVisible();

  await test.info().attach('Stripe Checkout', {
    body: await page.screenshot(),
    contentType: 'image/png'
  });
});
