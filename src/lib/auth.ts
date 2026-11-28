export interface AuthData {
  token: string;
  user: {
    id: number;
    nombre: string;
    email: string;
    role: 'ADMIN' | 'CUSTOMER';
  };
}

export function setSession(token: string) {
  document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
}

export function clearSession() {
  document.cookie = 'token=; path=/; max-age=0';
}

export function getToken(): string {
  const match = document.cookie
    .split('; ')
    .find((c) => c.startsWith('token='));
  return match ? match.substring('token='.length) : '';
}