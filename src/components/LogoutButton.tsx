'use client';

import { clearSession } from '@/lib/auth';

export default function LogoutButton() {
  const handleLogout = () => {
    clearSession();
    window.location.href = '/login';
  };

  return (
    <button
      onClick={handleLogout}
      className="text-red-600 hover:text-red-800 transition-colors"
    >
      Cerrar sesión
    </button>
  );
}