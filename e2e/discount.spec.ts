import { test, expect } from '@playwright/test';

test.describe('Discount code', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/cart');
  });

  test('accepts a valid discount code and shows the saving', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Discount code' }).fill('SAVE10');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByText('10% off')).toBeVisible();
  });

  test('shows an error for an unrecognised code', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Discount code' }).fill('BADCODE');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByText('Code not recognised')).toBeVisible();
  });

  test('updates the order total when a valid code is applied', async ({ page }) => {
    const totalBefore = await page.getByText(/Total/).textContent();
    await page.getByRole('textbox', { name: 'Discount code' }).fill('SAVE10');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByText(/Total/)).not.toHaveText(totalBefore!);
  });

  test('removes the discount when the code is cleared', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Discount code' }).fill('SAVE10');
    await page.getByRole('button', { name: 'Apply' }).click();
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByText('10% off')).not.toBeVisible();
  });
});
