"use client";

import Link from "next/link";
import { useState } from "react";
import { registerClient } from "@/lib/api";
import { saveAuth } from "@/lib/auth";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const auth = await registerClient({ fullName, email, password });
      saveAuth(auth);
      window.location.href = "/";
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo registrar el usuario.");
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Crear cuenta</p>
        <h1>Registro</h1>
        <p className="auth-description">
          Crea una cuenta para comprar entradas y generar tus tickets digitales.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            placeholder="Nombre completo"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />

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
            Crear cuenta
          </button>
        </form>

        <p className="auth-link">
          ¿Ya tienes cuenta? <Link href="/login">Inicia sesión</Link>
        </p>
      </section>
    </main>
  );
}
