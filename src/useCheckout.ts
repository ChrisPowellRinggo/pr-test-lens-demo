/**
 * @tested-by ./useCheckout.test.ts
 */

import { useState, useCallback } from 'react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CheckoutState {
  items: CartItem[];
  total: number;
  isSubmitting: boolean;
  error: string | null;
}

export function useCheckout(initialItems: CartItem[]) {
  const [state, setState] = useState<CheckoutState>({
    items: initialItems,
    total: calculateTotal(initialItems),
    isSubmitting: false,
    error: null,
  });

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setState(prev => {
      const items = prev.items.map(item =>
        item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item
      );
      return { ...prev, items, total: calculateTotal(items) };
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setState(prev => {
      const items = prev.items.filter(item => item.id !== id);
      return { ...prev, items, total: calculateTotal(items) };
    });
  }, []);

  const submit = useCallback(async (onSuccess: () => void) => {
    setState(prev => ({ ...prev, isSubmitting: true, error: null }));
    try {
      await placeOrder(state.items);
      onSuccess();
    } catch (err) {
      setState(prev => ({
        ...prev,
        isSubmitting: false,
        error: err instanceof Error ? err.message : 'Order failed',
      }));
    }
  }, [state.items]);

  return { ...state, updateQuantity, removeItem, submit };
}

function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

async function placeOrder(items: CartItem[]): Promise<void> {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}
