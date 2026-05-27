"use client";

import { useState } from "react";
import { checkoutPayment } from "@/lib/api";
import { getStoredAuth } from "@/lib/auth";
import type { CinemaFunction, Seat } from "@/types/cinema";

type PaymentClientProps = {
  cinemaFunction: CinemaFunction;
  seats: Seat[];
};

export default function PaymentClient({
  cinemaFunction,
  seats,
}: PaymentClientProps) {
  const [paymentMethod, setPaymentMethod] = useState("QR");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [message, setMessage] = useState("");
  const [isPaying, setIsPaying] = useState(false);

  async function handleConfirmPayment() {
    setMessage("");

    const auth = getStoredAuth();

    if (!auth) {
      window.location.href = `/login?redirect=${encodeURIComponent(
        window.location.pathname + window.location.search
      )}`;
      return;
    }

    if (auth.role !== "CLIENT" && auth.role !== "ADMIN") {
      setMessage("Debes iniciar sesión con una cuenta válida para comprar.");
      return;
    }

    if (seats.some((s) => !s.available)) {
      setMessage("Uno o más asientos están deshabilitados.");
      return;
    }

    if (paymentMethod === "Tarjeta") {
      if (!cardName.trim() || !cardNumber.trim()) {
        setMessage("Completa los datos de la tarjeta.");
        return;
      }
    }

    try {
      setIsPaying(true);

      const checkout = await checkoutPayment({
        userId: auth.userId,
        functionId: cinemaFunction.id,
        seatIds: seats.map((s) => s.id), 
        paymentMethod,
      });

      window.location.href = `/confirmacion?reservationId=${checkout.reservationId}`;
    } catch (error) {
      console.error(error);
      setMessage(
        error instanceof Error
          ? error.message
          : "No se pudo confirmar el pago."
      );
    } finally {
      setIsPaying(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="payment-layout">
        <div className="payment-card">
          <p className="eyebrow">Pago de entrada</p>
          <h1>Finalizar compra</h1>

          <div className="summary-box">
            <h2>{cinemaFunction.movie.title}</h2>
            <p>
              {cinemaFunction.date} · {cinemaFunction.time}
            </p>
            <p>{cinemaFunction.room.name}</p>

            <p>
              Asientos:
              <strong>
                {" "}
                {seats
                  .map((s) => `${s.rowLetter}${s.seatNumber}`)
                  .join(", ")}
              </strong>
            </p>

            <p>
              Total:
              <strong>
                {" "}
                {cinemaFunction.price * seats.length} Bs.
              </strong>
            </p>
          </div>

          <div className="payment-methods">
            <button
              type="button"
              className={paymentMethod === "QR" ? "method active" : "method"}
              onClick={() => setPaymentMethod("QR")}
            >
              Pago QR
            </button>

            <button
              type="button"
              className={
                paymentMethod === "Tarjeta" ? "method active" : "method"
              }
              onClick={() => setPaymentMethod("Tarjeta")}
            >
              Tarjeta
            </button>
          </div>

          {paymentMethod === "QR" ? (
            <div className="qr-box">
              <div className="qr-placeholder">QR</div>
              <p>Escanea este código para simular el pago aprobado.</p>
            </div>
          ) : (
            <div className="card-form">
              <label>
                Nombre del titular
                <input
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </label>

              <label>
                Número de tarjeta
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
              </label>
            </div>
          )}

          {message && <p className="form-error">{message}</p>}

          <button
            type="button"
            className="btn-primary-wide"
            disabled={isPaying}
            onClick={handleConfirmPayment}
          >
            {isPaying ? "Procesando pago..." : "Confirmar pago"}
          </button>
        </div>
      </section>
    </main>
  );
}