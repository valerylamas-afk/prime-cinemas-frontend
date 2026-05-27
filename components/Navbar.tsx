"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getStoredAuth, logout, type AuthUser } from "@/lib/auth";

export function Navbar() {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setAuthUser(getStoredAuth());
  }, []);

  function handleLogout() {
    logout();
    setAuthUser(null);
    window.location.href = "/";
  }

  const isAdmin = authUser?.role === "ADMIN";

  return (
    <nav>
      <Link className="nav-brand" href="/">
        <div className="nav-logo">🎬</div>

        <div className="nav-titles">
          <h1>Prime Cinemas</h1>
          <p>Cochabamba, Bolivia</p>
        </div>
      </Link>

      <div className="nav-links">
        <Link href="/">Cartelera</Link>

        {isAdmin && <Link href="/admin">Panel admin</Link>}

        {isAdmin && <Link href="/escanear">Validar tickets</Link>}
      </div>

      <div className="nav-icons">
        <Link title="Soporte Técnico" href="/soporte">
          <svg
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
            />
          </svg>
        </Link>

        {authUser ? (
          <>
            <Link title="Mi cuenta" href="/perfil">
              <svg
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </Link>

            <button
              type="button"
              className="nav-logout"
              onClick={handleLogout}
              title="Cerrar sesión"
            >
              Salir
            </button>
          </>
        ) : (
          <Link className="nav-login-btn" href="/login">
            Iniciar sesión
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;