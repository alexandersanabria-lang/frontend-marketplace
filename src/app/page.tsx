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

  const chipBase =
    'px-4 py-2 rounded-full text-sm font-medium border transition-all';
  const chipActive = 'bg-indigo-600 text-white border-indigo-600 shadow-sm';
  const chipIdle =
    'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-600';

  return (
    <div>
      <section className="bg-indigo-600 bg-linear-to-br from-indigo-600 to-violet-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h1 className="text-4xl font-bold text-white">
            Encuentra los mejores productos
          </h1>
          <p className="text-indigo-100 mt-3 text-lg max-w-xl">
            Tecnología y accesorios al mejor precio. Explora por categoría y
            descubre tu próxima compra.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 py-16 text-center">
            <p className="text-slate-500">No hay productos disponibles</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  {product.ImageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.ImageUrl}
                      alt={product.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  {product.category && (
                    <span className="absolute top-3 left-3 text-xs font-semibold text-indigo-700 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm">
                      {product.category.nombre}
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h2 className="font-semibold text-slate-900 line-clamp-1">
                    {product.nombre}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2 flex-1">
                    {product.descripcion || 'Sin descripción'}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-slate-900">
                      S/ {Number(product.precio).toFixed(2)}
                    </span>
                    <span className="text-sm font-medium text-indigo-600 group-hover:translate-x-1 transition-transform">
                      Ver más →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}