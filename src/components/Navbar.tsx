import Link from 'next/link';
import { getSession } from '@/lib/session';
import LogoutButton from './LogoutButton';

export default async function Navbar() {
  const session = await getSession();
  const linkClass =
    'text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors';

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-indigo-600 bg-linear-to-br from-indigo-600 to-violet-600 text-white font-bold flex items-center justify-center shadow-sm">
              P
            </span>
            <span className="text-xl font-bold text-slate-900">
              ProductStore
            </span>
          </Link>

          <div className="flex gap-5 items-center">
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
                <div className="hidden sm:flex items-center gap-2 pl-5 border-l border-slate-200">
                  <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold flex items-center justify-center">
                    {session.nombre.charAt(0).toUpperCase()}
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-medium text-slate-900">
                      {session.nombre}
                    </p>
                    <p className="text-[11px] font-semibold text-indigo-600">
                      {session.role}
                    </p>
                  </div>
                </div>
                <LogoutButton />
              </>
            ) : (
              <>
                <Link href="/login" className={linkClass}>
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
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