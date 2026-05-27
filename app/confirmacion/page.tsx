"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getTicketByReservationId } from "@/lib/api";
import type { TicketResponse } from "@/types/cinema";

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const reservationId = searchParams.get("reservationId");

  const [ticket, setTicket] = useState<TicketResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadTicket() {
      if (!reservationId) {
        setMessage("No se recibió una reserva.");
        setIsLoading(false);
        return;
      }

      try {
        const ticketData = await getTicketByReservationId(Number(reservationId));
        setTicket(ticketData);
      } catch (error) {
        console.error(error);
        setMessage(
          "No se pudo cargar el ticket. Verifica que hayas iniciado sesión y que la reserva exista."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadTicket();
  }, [reservationId]);

  if (isLoading) {
    return (
      <main className="ticket-page">
        <section className="ticket-card">
          <p className="eyebrow">Compra confirmada</p>
          <h1>Cargando ticket...</h1>
        </section>
      </main>
    );
  }

  if (message || !ticket) {
    return (
      <main className="ticket-page">
        <section className="ticket-card">
          <div className="ticket-status error">!</div>

          <p className="eyebrow">Ticket no disponible</p>
          <h1>No se pudo mostrar</h1>

          <p>{message || "No se encontró el ticket solicitado."}</p>

          <Link href="/" className="btn-primary-wide">
            Volver a cartelera
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="ticket-page">
      <section className="ticket-card">
        <div className="ticket-status success">✓</div>

        <p className="eyebrow">Compra confirmada</p>
        <h1>Ticket digital</h1>

        <div className="digital-ticket">
          <div className="ticket-header">
            <div>
              <span>Prime Cinemas</span>
              <strong>Entrada digital</strong>
            </div>

            <div className="ticket-code">#{ticket.ticketId}</div>
          </div>

          <div className="ticket-main">
            <div className="ticket-info">
              <div>
                <span>Película</span>
                <strong>{ticket.movieTitle}</strong>
              </div>

              <div>
                <span>Sala</span>
                <strong>{ticket.roomName}</strong>
              </div>

              <div>
                <span>Fecha</span>
                <strong>{ticket.functionDate}</strong>
              </div>

              <div>
                <span>Hora</span>
                <strong>{ticket.functionTime}</strong>
              </div>

              <div>
                <span>Asiento</span>
                <strong>{ticket.seatCode}</strong>
              </div>

              <div>
                <span>Estado</span>
                <strong>{ticket.ticketStatus}</strong>
              </div>
            </div>

            <div className="ticket-qr">
              <div className="qr-pattern">
                <span>{ticket.ticketId}</span>
              </div>

              <p className="ticket-qr-code">{ticket.qrCode}</p>
            </div>
          </div>

          <div className="ticket-footer">
            <p>
              Presenta este ticket en la entrada del cine. El personal puede
              validarlo usando el código QR.
            </p>
          </div>
        </div>

        <div className="ticket-actions">
          <Link href="/" className="btn-primary-wide">
            Volver a cartelera
          </Link>

          <Link href="/escanear" className="btn-secondary-wide">
            Ir a validación QR
          </Link>
        </div>
      </section>
    </main>
  );
}