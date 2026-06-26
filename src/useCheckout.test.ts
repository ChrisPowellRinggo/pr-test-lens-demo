import { renderHook, act } from '@testing-library/react';
import { useCheckout } from './useCheckout';

const ITEMS = [
  { id: 'a', name: 'Widget', price: 10, quantity: 2 },
  { id: 'b', name: 'Gadget', price: 25, quantity: 1 },
];

describe('useCheckout', () => {
  it('calculates the initial total', () => {
    const { result } = renderHook(() => useCheckout(ITEMS));
    // 10*2 + 25*1 = 45
    expect(result.current.total).toBe(45);
  });

  it('recalculates total when quantity changes', () => {
    const { result } = renderHook(() => useCheckout(ITEMS));
    act(() => result.current.updateQuantity('a', 5));
    // 10*5 + 25*1 = 75
    expect(result.current.total).toBe(75);
  });

  it('clamps quantity to zero — no negative quantities', () => {
    const { result } = renderHook(() => useCheckout(ITEMS));
    act(() => result.current.updateQuantity('a', -3));
    expect(result.current.items.find(i => i.id === 'a')?.quantity).toBe(0);
  });

  it('removes an item and recalculates total', () => {
    const { result } = renderHook(() => useCheckout(ITEMS));
    act(() => result.current.removeItem('a'));
    expect(result.current.items).toHaveLength(1);
    expect(result.current.total).toBe(25);
  });

  it('sets isSubmitting during order placement', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true });
    const { result } = renderHook(() => useCheckout(ITEMS));
    const onSuccess = jest.fn();

    let submitPromise: Promise<void>;
    act(() => { submitPromise = result.current.submit(onSuccess) as unknown as Promise<void>; });
    expect(result.current.isSubmitting).toBe(true);

    await act(async () => { await submitPromise; });
    expect(onSuccess).toHaveBeenCalled();
  });

  it('surfaces an error message when the order fails', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 });
    const { result } = renderHook(() => useCheckout(ITEMS));

    await act(async () => { await result.current.submit(jest.fn()); });
    expect(result.current.error).toBe('HTTP 500');
    expect(result.current.isSubmitting).toBe(false);
  });
});
