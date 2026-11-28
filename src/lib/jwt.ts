import { jwtVerify } from 'jose';

export interface SessionUser {
  id: number;
  nombre: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
}

export async function verifySession(
  token?: string
): Promise<SessionUser | null> {
  if (!token) return null;
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as SessionUser;
  } catch {
    return null;
  }
}