"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { validateTicketByQrCode } from "@/lib/api";
import { getAuthUser } from "@/lib/auth";
import type { ValidateTicketResponse } from "@/types/cinema";

export default function ScanClient() {
  const [qrCode, setQrCode] = useState("");
  const [result, setResult] = useState<ValidateTicketResponse | null>(null);
  const [message, setMessage] = useState("");
  const [isAllowed, setIsAllowed] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const authUser = getAuthUser();

    if (!authUser) {
      window.location.href = "/login?redirect=/escanear";
      return;
    }

    if (authUser.role !== "ADMIN") {
      setIsAllowed(false);
      setIsCheckingAuth(false);
      return;
    }

    setIsAllowed(true);
    setIsCheckingAuth(false);
  }, []);

  async function handleValidate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setResult(null);

    if (!qrCode.trim()) {
      setMessage("Ingresa o pega el código QR del ticket.");
      return;
    }

    try {
      const response = await validateTicketByQrCode({
        qrCode: qrCode.trim(),
      });

      setResult(response);
    } catch (error) {
      console.error(error);
      setMessage("No se pudo validar el ticket.");
    }
  }

  if (isCheckingAuth) {
    return (
      <main className="scan-page">
        <section className="scan-card">
          <p className="eyebrow">Validación QR</p>
          <h1>Verificando acceso...</h1>
        </section>
      </main>
    );
  }

  if (!isAllowed) {
    return (
      <main className="scan-page">
        <section className="scan-card">
          <p className="eyebrow">Acceso denegado</p>
          <h1>Solo administradores</h1>

          <p>
            La revisión y validación de tickets está disponible solo para
            usuarios con rol ADMIN.
          </p>

          <Link href="/" className="btn-primary-wide">
            Volver a cartelera
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="scan-page">
      <section className="scan-card">
        <p className="eyebrow">Validación QR</p>
        <h1>Revisión de tickets</h1>

        <div className="scanner-frame">
          <div className="scanner-corners" />
          <span>Área de escaneo</span>
        </div>

        <form className="scan-form" onSubmit={handleValidate}>
          <input
            value={qrCode}
            onChange={(event) => setQrCode(event.target.value)}
            placeholder="Pega aquí el código QR del ticket"
          />

          <button className="btn-primary-wide" type="submit">
            Validar ticket
          </button>
        </form>

        {message && <p className="form-error">{message}</p>}

        {result && (
          <div
            className={result.valid ? "scan-result valid" : "scan-result invalid"}
          >
            <h2>{result.valid ? "Ingreso autorizado" : "Ticket rechazado"}</h2>

            <p>{result.message}</p>

            {result.ticket && (
              <div className="scan-ticket-data">
                <p>Película: {result.ticket.movieTitle}</p>
                <p>Sala: {result.ticket.roomName}</p>
                <p>
                  Función: {result.ticket.functionDate}{" "}
                  {result.ticket.functionTime}
                </p>
                <p>Asiento: {result.ticket.seatCode}</p>
                <p>Estado: {result.ticket.ticketStatus}</p>
              </div>
            )}
          </div>
        )}

        <Link href="/admin" className="btn-secondary-wide">
          Volver al panel admin
        </Link>
      </section>
    </main>
  );
}