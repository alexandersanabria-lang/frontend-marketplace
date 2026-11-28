import Link from 'next/link';
import { getSession } from '@/lib/session';
import LogoutButton from './LogoutButton';

export default async function Navbar() {
  const session = await getSession();
  const linkClass = 'text-gray-600 hover:text-gray-900 transition-colors';

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-semibold text-gray-900">
            ProductStore
          </Link>
          <div className="flex gap-6 items-center">
            {session ? (
              <>
                <Link href="/" className={linkClass}>
                  Productos
                </Link>
                {session.role === 'ADMIN' && (
                  <Link href="/admin" className={linkClass}>
                    Admin
                  </Link>
                )}
                <span className="text-sm text-gray-500">
                  {session.nombre} ({session.role})
                </span>
                <LogoutButton />
              </>
            ) : (
              <>
                <Link href="/login" className={linkClass}>
                  Iniciar sesión
                </Link>
                <Link href="/register" className={linkClass}>
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}