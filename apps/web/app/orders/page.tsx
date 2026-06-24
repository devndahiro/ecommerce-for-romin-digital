import { api } from '../../src/lib/api';

export default async function OrdersPage() {
  const orders = await api('/orders');
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">My Orders</h1>
      <pre className="bg-gray-100 p-4 rounded">{JSON.stringify(orders, null, 2)}</pre>
    </div>
  );
}
