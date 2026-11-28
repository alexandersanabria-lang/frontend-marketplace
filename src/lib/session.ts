import { cookies } from 'next/headers';
import { verifySession } from './jwt';

export async function getSession() {
  const store = await cookies();
  return verifySession(store.get('token')?.value);
}