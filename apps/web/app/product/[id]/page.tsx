import { notFound } from 'next/navigation';
import { api } from '../../../src/lib/api';

export default async function ProductDetail({ params }: { params: { id: string } }) {
  const product = await api(`/products/${params.id}`);
  if (!product) return notFound();
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <div className="font-bold mb-4">${product.price}</div>
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Reviews</h2>
      </div>
    </div>
  );
}
