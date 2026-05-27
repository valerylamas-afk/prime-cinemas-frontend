"use client";

import Link from "next/link";
import { useState } from "react";
import {
  createFunction,
  createMovie,
  createRoom,
  createSeatsBatch,
} from "@/lib/api";

import type {
  CinemaFunction,
  Movie,
  Reservation,
  Room,
  Seat,
} from "@/types/cinema";

type AdminClientProps = {
  movies: Movie[];
  rooms: Room[];
  functions: CinemaFunction[];
  seats: Seat[];
  reservations: Reservation[];
};

export default function AdminClient({
  movies,
  rooms,
  functions,
  seats,
  reservations,
}: AdminClientProps) {
  const [message, setMessage] = useState("");

  const [movieForm, setMovieForm] = useState({
    title: "",
    genre: "",
    durationMinutes: "",
    classification: "",
    synopsis: "",
    imageUrl: "",
  });

  const [roomForm, setRoomForm] = useState({
    name: "",
    capacity: "",
    roomType: "",
  });

  const [functionForm, setFunctionForm] = useState({
    date: "",
    time: "",
    price: "",
    status: "AVAILABLE",
    movieId: "",
    roomId: "",
  });

  const [seatBatchForm, setSeatBatchForm] = useState({
    roomId: "",
    startRowLetter: "A",
    rowCount: "",
    seatsPerRow: "",
  });

  async function handleCreateMovie(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      await createMovie({
        title: movieForm.title,
        genre: movieForm.genre,
        durationMinutes: Number(movieForm.durationMinutes),
        classification: movieForm.classification,
        synopsis: movieForm.synopsis,
        imageUrl: movieForm.imageUrl,
      });

      setMessage("Película registrada correctamente.");
      window.location.reload();
    } catch (error) {
      console.error(error);
      setMessage("No se pudo registrar la película.");
    }
  }

  async function handleCreateRoom(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      await createRoom({
        name: roomForm.name,
        capacity: Number(roomForm.capacity),
        roomType: roomForm.roomType,
      });

      setMessage("Sala registrada correctamente.");
      window.location.reload();
    } catch (error) {
      console.error(error);
      setMessage("No se pudo registrar la sala.");
    }
  }

  async function handleCreateFunction(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      await createFunction({
        date: functionForm.date,
        time: functionForm.time,
        price: Number(functionForm.price),
        status: functionForm.status,
        movieId: Number(functionForm.movieId),
        roomId: Number(functionForm.roomId),
      });

      setMessage("Función registrada correctamente.");
      window.location.reload();
    } catch (error) {
      console.error(error);
      setMessage("No se pudo registrar la función.");
    }
  }

  async function handleCreateSeatsBatch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const createdSeats = await createSeatsBatch({
        roomId: Number(seatBatchForm.roomId),
        startRowLetter: seatBatchForm.startRowLetter.toUpperCase(),
        rowCount: Number(seatBatchForm.rowCount),
        seatsPerRow: Number(seatBatchForm.seatsPerRow),
      });

      setMessage(`Se generaron ${createdSeats.length} asientos correctamente.`);
      window.location.reload();
    } catch (error) {
      console.error(error);
      setMessage("No se pudieron generar los asientos.");
    }
  }

  return (
    <main className="admin-page">
      <section className="admin-hero">
  <p className="eyebrow">Panel administrativo</p>
  <h1>Administración Prime Cinemas</h1>
  <p>
    Gestiona películas, salas, funciones, asientos, reservas y validación
    de tickets desde el frontend conectado al backend.
  </p>
</section>

<section className="admin-actions">
  <Link href="/escanear" className="admin-action-card">
    <strong>Validar tickets</strong>
    <span>Revisar QR/código de entradas en puerta.</span>
  </Link>

  <Link href="/" className="admin-action-card">
    <strong>Ver cartelera</strong>
    <span>Ir a la pantalla pública del cine.</span>
  </Link>
</section>

{message && <div className="admin-message">{message}</div>}

<section className="admin-grid">
        <form className="admin-card" onSubmit={handleCreateMovie}>
          <h2>Registrar película</h2>

          <input
            placeholder="Título"
            value={movieForm.title}
            onChange={(event) =>
              setMovieForm({ ...movieForm, title: event.target.value })
            }
          />

          <input
            placeholder="Género"
            value={movieForm.genre}
            onChange={(event) =>
              setMovieForm({ ...movieForm, genre: event.target.value })
            }
          />

          <input
            placeholder="Duración en minutos"
            type="number"
            value={movieForm.durationMinutes}
            onChange={(event) =>
              setMovieForm({
                ...movieForm,
                durationMinutes: event.target.value,
              })
            }
          />

          <input
            placeholder="Clasificación"
            value={movieForm.classification}
            onChange={(event) =>
              setMovieForm({
                ...movieForm,
                classification: event.target.value,
              })
            }
          />

          <textarea
            placeholder="Sinopsis"
            value={movieForm.synopsis}
            onChange={(event) =>
              setMovieForm({ ...movieForm, synopsis: event.target.value })
            }
          />

          <input
            placeholder="URL de imagen"
            value={movieForm.imageUrl}
            onChange={(event) =>
              setMovieForm({ ...movieForm, imageUrl: event.target.value })
            }
          />

          <button type="submit">Guardar película</button>
        </form>

        <form className="admin-card" onSubmit={handleCreateRoom}>
          <h2>Registrar sala</h2>

          <input
            placeholder="Nombre de sala"
            value={roomForm.name}
            onChange={(event) =>
              setRoomForm({ ...roomForm, name: event.target.value })
            }
          />

          <input
            placeholder="Capacidad"
            type="number"
            value={roomForm.capacity}
            onChange={(event) =>
              setRoomForm({ ...roomForm, capacity: event.target.value })
            }
          />

          <input
            placeholder="Tipo de sala: 2D, 3D, VIP"
            value={roomForm.roomType}
            onChange={(event) =>
              setRoomForm({ ...roomForm, roomType: event.target.value })
            }
          />

          <button type="submit">Guardar sala</button>
        </form>

        <form className="admin-card" onSubmit={handleCreateFunction}>
          <h2>Registrar función</h2>

          <select
            value={functionForm.movieId}
            onChange={(event) =>
              setFunctionForm({
                ...functionForm,
                movieId: event.target.value,
              })
            }
          >
            <option value="">Seleccionar película</option>
            {movies.map((movie) => (
              <option key={movie.id} value={movie.id}>
                {movie.title}
              </option>
            ))}
          </select>

          <select
            value={functionForm.roomId}
            onChange={(event) =>
              setFunctionForm({
                ...functionForm,
                roomId: event.target.value,
              })
            }
          >
            <option value="">Seleccionar sala</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} - {room.roomType}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={functionForm.date}
            onChange={(event) =>
              setFunctionForm({ ...functionForm, date: event.target.value })
            }
          />

          <input
            type="time"
            value={functionForm.time.replace(":00", "")}
            onChange={(event) =>
              setFunctionForm({
                ...functionForm,
                time: `${event.target.value}:00`,
              })
            }
          />

          <input
            placeholder="Precio"
            type="number"
            value={functionForm.price}
            onChange={(event) =>
              setFunctionForm({ ...functionForm, price: event.target.value })
            }
          />

          <select
            value={functionForm.status}
            onChange={(event) =>
              setFunctionForm({ ...functionForm, status: event.target.value })
            }
          >
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="SOLD_OUT">SOLD_OUT</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>

          <button type="submit">Guardar función</button>
        </form>

        <form className="admin-card" onSubmit={handleCreateSeatsBatch}>
          <h2>Generar asientos por sala</h2>

          <select
            value={seatBatchForm.roomId}
            onChange={(event) =>
              setSeatBatchForm({
                ...seatBatchForm,
                roomId: event.target.value,
              })
            }
          >
            <option value="">Seleccionar sala</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} - {room.roomType}
              </option>
            ))}
          </select>

          <input
            placeholder="Fila inicial, por ejemplo A"
            maxLength={1}
            value={seatBatchForm.startRowLetter}
            onChange={(event) =>
              setSeatBatchForm({
                ...seatBatchForm,
                startRowLetter: event.target.value,
              })
            }
          />

          <input
            placeholder="Cantidad de filas"
            type="number"
            value={seatBatchForm.rowCount}
            onChange={(event) =>
              setSeatBatchForm({
                ...seatBatchForm,
                rowCount: event.target.value,
              })
            }
          />

          <input
            placeholder="Asientos por fila"
            type="number"
            value={seatBatchForm.seatsPerRow}
            onChange={(event) =>
              setSeatBatchForm({
                ...seatBatchForm,
                seatsPerRow: event.target.value,
              })
            }
          />

          <div className="admin-help">
            Ejemplo: fila inicial A, 3 filas y 5 asientos por fila genera
            A1-A5, B1-B5 y C1-C5.
          </div>

          <button type="submit">Generar asientos</button>
        </form>
      </section>

      <section className="admin-lists">
        <div className="admin-list-card">
          <h2>Películas activas</h2>
          {movies.length === 0 ? (
            <p>No hay películas activas.</p>
          ) : (
            movies.map((movie) => (
              <p key={movie.id}>
                #{movie.id} — {movie.title} — {movie.genre}
              </p>
            ))
          )}
        </div>

        <div className="admin-list-card">
          <h2>Salas activas</h2>
          {rooms.length === 0 ? (
            <p>No hay salas activas.</p>
          ) : (
            rooms.map((room) => (
              <p key={room.id}>
                #{room.id} — {room.name} — {room.roomType} — {room.capacity}{" "}
                asientos
              </p>
            ))
          )}
        </div>

        <div className="admin-list-card">
          <h2>Funciones</h2>
          {functions.length === 0 ? (
            <p>No hay funciones registradas.</p>
          ) : (
            functions.map((cinemaFunction) => (
              <p key={cinemaFunction.id}>
                #{cinemaFunction.id} — {cinemaFunction.movie.title} —{" "}
                {cinemaFunction.room.name} — {cinemaFunction.date}{" "}
                {cinemaFunction.time}
              </p>
            ))
          )}
        </div>

        <div className="admin-list-card">
          <h2>Asientos</h2>
          {seats.length === 0 ? (
            <p>No hay asientos registrados.</p>
          ) : (
            seats.map((seat) => (
              <p key={seat.id}>
                #{seat.id} — {seat.rowLetter}
                {seat.seatNumber} —{" "}
                {seat.room ? seat.room.name : "Sin sala"} —{" "}
                {seat.available ? "Habilitado" : "Deshabilitado"}
              </p>
            ))
          )}
        </div>

        <div className="admin-list-card">
          <h2>Reservas</h2>
          {reservations.length === 0 ? (
            <p>No hay reservas registradas.</p>
          ) : (
            reservations.map((reservation) => (
              <p key={reservation.id}>
                #{reservation.id} — {reservation.function.movie.title} —
                Asiento {reservation.seat.rowLetter}
                {reservation.seat.seatNumber} — {reservation.status}
              </p>
            ))
          )}
        </div>
      </section>
    </main>
  );
}