/**
 * @tested-by ./calculateCosts.test.ts
 */

const TAX_RATE = 0.2;
const SHIPPING_FLAT_RATE = 4.99;
const FREE_SHIPPING_THRESHOLD = 50;

export interface CostBreakdown {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

// Calculates a full cost breakdown for a list of line items, optionally
// applying a currency conversion rate (e.g. USD → GBP).
export function calculateCosts(
  items: { price: number; quantity: number }[],
  currencyRate = 1
): CostBreakdown {
  const subtotal  = items.reduce((sum, i) => sum + i.price * i.quantity, 0) * currencyRate;
  const tax       = subtotal * TAX_RATE;
  const shipping  = subtotal >= FREE_SHIPPING_THRESHOLD * currencyRate ? 0 : SHIPPING_FLAT_RATE;
  return { subtotal, tax, shipping, total: subtotal + tax + shipping };
}
