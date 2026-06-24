'use client';
import { useState } from 'react';
import { apiClient } from '../../src/lib/api';

export default function CheckoutPage() {
  const [items, setItems] = useState<{ productId: string; quantity: number }[]>([]);
  const [message, setMessage] = useState('');

  const submit = async () => {
    const res = await apiClient('/orders', {
      method: 'POST',
      body: JSON.stringify({ items }),
    });
    setMessage(`Order created: ${res.id}`);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Checkout (stub)</h1>
      <button className="px-4 py-2 bg-black text-white" onClick={submit}>
        Place Order
      </button>
      {message && <div className="mt-4">{message}</div>}
    </div>
  );
}
