"use client";

import { useState } from "react";
import type {
  CinemaFunction,
  SeatAvailability,
} from "@/types/cinema";

type SeatSelectorClientProps = {
  cinemaFunction: CinemaFunction;
  seats: SeatAvailability[];
};

export default function SeatSelectorClient({
  cinemaFunction,
  seats,
}: SeatSelectorClientProps) {
  const [selectedSeatIds, setSelectedSeatIds] = useState<number[]>([]);
  console.log("Estado actual:", selectedSeatIds); 
  const [message, setMessage] = useState("");

  function handleContinueToPayment() {
  console.log("Asientos seleccionados:", selectedSeatIds);

  alert(JSON.stringify(selectedSeatIds));

  if (selectedSeatIds.length === 0) {
    setMessage("Selecciona un asiento disponible antes de continuar.");
    return;
  }

  const url = `/pago?functionId=${cinemaFunction.id}&seatIds=${selectedSeatIds.join(",")}`;

  console.log("URL:", url);

  window.location.href = url;
}

  return (
    <main className="page-shell">
      <section className="booking-header">
        <p className="eyebrow">Selección de asientos</p>

        <h1>{cinemaFunction.movie.title}</h1>

        <p>
          {cinemaFunction.date} · {cinemaFunction.time} ·{" "}
          {cinemaFunction.room.name}
        </p>

        <p>
          Precio por entrada: {cinemaFunction.price} Bs.
        </p>
      </section>

      <section className="screen-section">
        <div className="screen">Pantalla</div>

        <div className="seat-grid">
          {seats.map((seat) => {
            const isSelected = selectedSeatIds.includes(seat.id);

            return (
              <button
                key={seat.id}
                type="button"
                disabled={!seat.available}
                className={`seat ${isSelected ? "selected" : ""} ${
                  !seat.available ? "occupied" : ""
                }`}
                
                onClick={() => {
                    let updatedSeats: number[] = [];

                    setSelectedSeatIds((prev) => {
                      if (prev.includes(seat.id)) {
                        updatedSeats = prev.filter((id) => id !== seat.id);
                      } else {
                        updatedSeats = [...prev, seat.id];
                      }

                      console.log("Nuevo estado:", updatedSeats);

                      return updatedSeats;
                    });

                    setMessage("");
                  }}
              >
                {seat.rowLetter}
                {seat.seatNumber}
              </button>
            );
          })}
        </div>

        <div className="seat-legend">
          <span>
            <i className="legend-box available" /> Disponible
          </span>

          <span>
            <i className="legend-box selected" /> Seleccionado
          </span>

          <span>
            <i className="legend-box occupied" /> Ocupado
          </span>
        </div>

        {message && (
          <p className="form-error">{message}</p>
        )}

        <button
          type="button"
          className="btn-primary-wide"
          onClick={handleContinueToPayment}
        >
          Continuar al pago
        </button>
      </section>
    </main>
  );
}