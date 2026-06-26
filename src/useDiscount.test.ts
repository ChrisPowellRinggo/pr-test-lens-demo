import { renderHook, act } from '@testing-library/react';
import { useDiscount } from './useDiscount';

describe('useDiscount', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('starts with no code, no discount, and no error', () => {
    const { result } = renderHook(() => useDiscount());
    expect(result.current.code).toBe('');
    expect(result.current.percentOff).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('sets isValidating while the request is in flight', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ percentOff: 10 }),
    });
    const { result } = renderHook(() => useDiscount());
    let applyPromise: Promise<void>;
    act(() => { applyPromise = result.current.apply('SAVE10') as unknown as Promise<void>; });
    expect(result.current.isValidating).toBe(true);
    await act(async () => { await applyPromise; });
    expect(result.current.isValidating).toBe(false);
  });

  it('stores the percentOff value on a valid code', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ percentOff: 20 }),
    });
    const { result } = renderHook(() => useDiscount());
    await act(async () => { await result.current.apply('WELCOME20'); });
    expect(result.current.percentOff).toBe(20);
    expect(result.current.error).toBeNull();
  });

  it('sets an error message on an invalid code', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({ ok: false });
    const { result } = renderHook(() => useDiscount());
    await act(async () => { await result.current.apply('BADCODE'); });
    expect(result.current.error).toBe('Code not recognised');
    expect(result.current.percentOff).toBeNull();
  });

  it('resets all state when cleared', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ percentOff: 15 }),
    });
    const { result } = renderHook(() => useDiscount());
    await act(async () => { await result.current.apply('SAVE15'); });
    act(() => result.current.clear());
    expect(result.current.code).toBe('');
    expect(result.current.percentOff).toBeNull();
  });
});
