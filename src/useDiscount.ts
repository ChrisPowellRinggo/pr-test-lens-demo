/**
 * @tested-by ./useDiscount.test.ts
 * @tested-by ../e2e/discount.spec.ts
 */

import { useState, useCallback } from 'react';

interface DiscountState {
  code: string;
  percentOff: number | null;
  error: string | null;
  isValidating: boolean;
}

export function useDiscount() {
  const [state, setState] = useState<DiscountState>({
    code: '',
    percentOff: null,
    error: null,
    isValidating: false,
  });

  const apply = useCallback(async (code: string) => {
    setState(prev => ({ ...prev, code, isValidating: true, error: null, percentOff: null }));
    try {
      const result = await validateCode(code);
      setState(prev => ({ ...prev, isValidating: false, percentOff: result.percentOff }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        isValidating: false,
        error: err instanceof Error ? err.message : 'Invalid code',
      }));
    }
  }, []);

  const clear = useCallback(() => {
    setState({ code: '', percentOff: null, error: null, isValidating: false });
  }, []);

  return { ...state, apply, clear };
}

async function validateCode(code: string): Promise<{ percentOff: number }> {
  const response = await fetch(`/api/discounts/${encodeURIComponent(code)}`);
  if (!response.ok) throw new Error('Code not recognised');
  return response.json();
}
