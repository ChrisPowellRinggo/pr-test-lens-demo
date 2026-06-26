import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartSummary } from './CartSummary';

const ITEMS = [
  { id: 'a', name: 'Widget', price: 10, quantity: 2 },
  { id: 'b', name: 'Gadget', price: 25, quantity: 1 },
];

describe('CartSummary', () => {
  it('renders a line for each cart item', () => {
    render(<CartSummary items={ITEMS} onCheckout={jest.fn()} />);
    expect(screen.getByText(/Widget/)).toBeInTheDocument();
    expect(screen.getByText(/Gadget/)).toBeInTheDocument();
  });

  it('displays the calculated subtotal, tax, and total', () => {
    render(<CartSummary items={ITEMS} onCheckout={jest.fn()} />);
    expect(screen.getByText('$45.00')).toBeInTheDocument(); // subtotal
    expect(screen.getByText('$9.00')).toBeInTheDocument();  // tax
    expect(screen.getByText('Free')).toBeInTheDocument();   // shipping waived
    expect(screen.getByText('$54.00')).toBeInTheDocument(); // total
  });

  it('applies the currency rate and symbol', () => {
    render(
      <CartSummary items={ITEMS} currencyRate={0.79} currencySymbol="£" onCheckout={jest.fn()} />
    );
    expect(screen.getByText(/£/)).toBeInTheDocument();
  });

  it('disables the checkout button when the cart is empty', () => {
    render(<CartSummary items={[]} onCheckout={jest.fn()} />);
    expect(screen.getByRole('button', { name: /checkout/ })).toBeDisabled();
  });

  it('calls onCheckout when the button is clicked', async () => {
    const onCheckout = jest.fn();
    render(<CartSummary items={ITEMS} onCheckout={onCheckout} />);
    await userEvent.click(screen.getByRole('button', { name: /checkout/ }));
    expect(onCheckout).toHaveBeenCalledTimes(1);
  });
});
