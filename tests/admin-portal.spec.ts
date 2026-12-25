import { test, expect } from '@playwright/test';

test.describe('Aqualux without the admin page', () => {
  for (const url of ['/#admin', '/admin']) {
    test(`should show the normal landing page at ${url}`, async ({ page }) => {
      await page.goto(url);
      await expect(page.getByText('Percaya Diri Berenang').first()).toBeVisible();
      await expect(page.locator('input[type="password"]')).toHaveCount(0);
      await expect(page.getByText(/Portal Admin|Admin Portal/i)).toHaveCount(0);
    });
  }

  test('should ignore prices saved in the browser by the old version', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('aqualux_admin_contacts_v1', JSON.stringify({ faqihPhone: '0800000000', abedPhone: '0800000000' }));
    });
    await page.goto('/');
    await expect(page.getByText('082142698440').first()).toBeAttached();
    await expect(page.getByText('0800000000')).toHaveCount(0);
  });
});
