import Link from 'next/link';
import { Product, Category, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProducts(categoryId?: string): Promise<Product[]> {
  const query = categoryId ? `?categoryId=${categoryId}` : '';
  const res = await fetch(`${API_URL}/products${query}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Error al obtener productos');
  }
  const json: ApiResponse<Product[]> = await res.json();
  return json.data;
}

async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${API_URL}/categories`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Error al obtener categorías');
  }
  const json: ApiResponse<Category[]> = await res.json();
  return json.data;
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(categoria),
    getCategories(),
  ]);

  const chipBase = 'px-4 py-2 rounded-full text-sm border transition-colors';
  const chipActive = 'bg-blue-600 text-white border-blue-600';
  const chipIdle =
    'bg-white text-gray-700 border-gray-300 hover:bg-gray-50';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Productos</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/"
          className={`${chipBase} ${!categoria ? chipActive : chipIdle}`}
        >
          Todas
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/?categoria=${cat.id}`}
            className={`${chipBase} ${
              String(cat.id) === categoria ? chipActive : chipIdle
            }`}
          >
            {cat.nombre}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <p className="text-gray-500">No hay productos disponibles</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              {product.ImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.ImageUrl}
                  alt={product.nombre}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                {product.category && (
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {product.category.nombre}
                  </span>
                )}
                <h2 className="text-lg font-semibold text-gray-900 mt-2">
                  {product.nombre}
                </h2>
                <p className="text-xl font-bold text-blue-600 mt-2">
                  S/ {Number(product.precio).toFixed(2)}
                </p>
                {product.descripcion && (
                  <p className="text-gray-600 mt-2 text-sm">
                    {product.descripcion}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}