/**
 * @tested-by ./CartSummary.test.tsx
 * @tested-by ../e2e/checkout.spec.ts
 */

import React from 'react';
import { calculateCosts, type CostBreakdown } from './calculateCosts';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartSummaryProps {
  items: CartItem[];
  currencyRate?: number;
  currencySymbol?: string;
  onCheckout: () => void;
}

export function CartSummary({
  items,
  currencyRate = 1,
  currencySymbol = '$',
  onCheckout,
}: CartSummaryProps) {
  const costs: CostBreakdown = calculateCosts(items, currencyRate);
  const fmt = (n: number) => `${currencySymbol}${n.toFixed(2)}`;

  return (
    <div aria-label="Cart summary">
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name} × {item.quantity} — {fmt(item.price * item.quantity * currencyRate)}
          </li>
        ))}
      </ul>
      <dl>
        <dt>Subtotal</dt><dd>{fmt(costs.subtotal)}</dd>
        <dt>Tax</dt>     <dd>{fmt(costs.tax)}</dd>
        <dt>Shipping</dt><dd>{costs.shipping === 0 ? 'Free' : fmt(costs.shipping)}</dd>
        <dt>Total</dt>   <dd>{fmt(costs.total)}</dd>
      </dl>
      <button onClick={onCheckout} disabled={items.length === 0}>
        Proceed to checkout
      </button>
    </div>
  );
}
