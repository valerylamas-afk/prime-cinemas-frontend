"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { login } from "@/lib/api";
import { saveAuth } from "@/lib/auth";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const auth = await login({ email, password });
      saveAuth(auth);

      if (redirect) {
        window.location.href = redirect;
        return;
      }

      window.location.href = auth.role === "ADMIN" ? "/admin" : "/";
    } catch {
      setMessage("Correo o contraseña incorrectos.");
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Acceso</p>
        <h1>Iniciar sesión</h1>
        <p className="auth-description">
          Usa tu cuenta de cliente o tus credenciales de administrador. El
          sistema detectará automáticamente tu rol.
        </p>

        <div className="admin-credentials-box">
          <strong>Administrador de prueba</strong>
          <span>Correo: admin@primecinemas.com</span>
          <span>Contraseña: Admin12345</span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          {message && <p className="form-error">{message}</p>}

          <button type="submit" className="btn-primary-wide">
            Entrar
          </button>
        </form>

        <p className="auth-link">
          ¿No tienes cuenta? <Link href="/registro">Regístrate como cliente</Link>
        </p>
      </section>
    </main>
  );
}
