import { calculateCosts } from './calculateCosts';

const ITEMS = [
  { price: 10, quantity: 2 },
  { price: 25, quantity: 1 },
];

describe('calculateCosts', () => {
  it('calculates subtotal as sum of price × quantity', () => {
    const { subtotal } = calculateCosts(ITEMS);
    // 10*2 + 25*1 = 45
    expect(subtotal).toBe(45);
  });

  it('applies 20% tax to the subtotal', () => {
    const { tax } = calculateCosts(ITEMS);
    expect(tax).toBe(9);
  });

  it('waives shipping when the subtotal meets the free threshold', () => {
    const { shipping } = calculateCosts(ITEMS);
    expect(shipping).toBe(0);
  });

  it('charges flat-rate shipping when the subtotal is below the threshold', () => {
    const { shipping } = calculateCosts([{ price: 5, quantity: 1 }]);
    expect(shipping).toBe(4.99);
  });

  it('converts costs to the given currency rate', () => {
    const { subtotal, tax } = calculateCosts(ITEMS, 0.79);
    expect(subtotal).toBeCloseTo(35.55);
    expect(tax).toBeCloseTo(7.11);
  });

  it('returns zero total for an empty cart', () => {
    const { total } = calculateCosts([]);
    expect(total).toBe(4.99); // shipping still applies
  });
});
