import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/jwt';

const PUBLIC_PATHS = ['/login', '/register'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;
  const session = await verifySession(token);
  const isPublic = PUBLIC_PATHS.includes(pathname);

  // Sin sesión válida: solo se permite login y registro
  if (!session) {
    const response = isPublic
      ? NextResponse.next()
      : NextResponse.redirect(new URL('/login', request.url));
    if (token) response.cookies.delete('token');
    return response;
  }

  // Con sesión: no tiene sentido volver a login o registro
  if (isPublic) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // /admin solo para ADMIN
  if (pathname.startsWith('/admin') && session.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};