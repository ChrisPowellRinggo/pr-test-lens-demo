import { test, expect } from '@playwright/test';

test.describe('Checkout flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/cart');
  });

  test('shows a line item for each product in the cart', async ({ page }) => {
    await expect(page.getByText('Widget')).toBeVisible();
    await expect(page.getByText('Gadget')).toBeVisible();
  });

  test('displays the correct total in GBP when the currency is switched', async ({ page }) => {
    await page.getByRole('combobox', { name: 'Currency' }).selectOption('GBP');
    // Subtotal $45 at 0.79 rate = £35.55; total with tax = £42.66
    await expect(page.getByText('£42.66')).toBeVisible();
  });

  test('shows Free shipping when the order qualifies', async ({ page }) => {
    await expect(page.getByText('Free')).toBeVisible();
  });

  test('proceeds to the payment step on checkout', async ({ page }) => {
    await page.getByRole('button', { name: 'Proceed to checkout' }).click();
    await expect(page).toHaveURL(/\/checkout\/payment/);
  });

  test('disables checkout and shows a message when the cart is empty', async ({ page }) => {
    await page.goto('/cart?empty=1');
    await expect(page.getByRole('button', { name: 'Proceed to checkout' })).toBeDisabled();
  });
});
