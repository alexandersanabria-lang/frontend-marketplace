import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error('Error al obtener el producto');
  }
  const json: ApiResponse<Product> = await res.json();
  return json.data;
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="text-blue-600 hover:text-blue-800 text-sm mb-6 inline-block"
      >
        ← Volver a productos
      </Link>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {product.ImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.ImageUrl}
            alt={product.nombre}
            className="w-full h-72 object-cover"
          />
        )}
        <div className="p-8">
          {product.category && (
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
              {product.category.nombre}
            </span>
          )}
          <h1 className="text-3xl font-bold text-gray-900 mt-3">
            {product.nombre}
          </h1>
          <p className="text-2xl font-bold text-blue-600 mt-4">
            S/ {Number(product.precio).toFixed(2)}
          </p>

          <h2 className="text-lg font-semibold text-gray-900 mt-6">
            Descripción
          </h2>
          <p className="text-gray-600 mt-2">
            {product.descripcion || 'Sin descripción'}
          </p>

          <p className="text-sm text-gray-400 mt-6">
            ID del producto: {product.id}
          </p>
        </div>
      </div>
    </div>
  );
}