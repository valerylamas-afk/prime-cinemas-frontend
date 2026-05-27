"use client";

import { useEffect, useState } from "react";
import {
  getFunctions,
  getMovies,
  getReservations,
  getRooms,
  getSeats,
} from "@/lib/api";
import { getStoredAuth } from "@/lib/auth";
import type {
  CinemaFunction,
  Movie,
  Reservation,
  Room,
  Seat,
} from "@/types/cinema";
import AdminClient from "./AdminClient";

export default function AdminPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [functions, setFunctions] = useState<CinemaFunction[]>([]);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const authUser = getStoredAuth();

    if (!authUser) {
      window.location.href = "/login?redirect=/admin";
      return;
    }

    if (authUser.role !== "ADMIN") {
      window.location.href = "/";
      return;
    }

    async function loadAdminData() {
      try {
        const [
          moviesData,
          roomsData,
          functionsData,
          seatsData,
          reservationsData,
        ] = await Promise.all([
          getMovies(),
          getRooms(),
          getFunctions(),
          getSeats(),
          getReservations(),
        ]);

        setMovies(moviesData);
        setRooms(roomsData);
        setFunctions(functionsData);
        setSeats(seatsData);
        setReservations(reservationsData);
      } catch (error) {
        console.error(error);
        setMessage(
          "No se pudo cargar el panel administrativo. Verifica que el backend esté corriendo y que hayas iniciado sesión como ADMIN."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadAdminData();
  }, []);

  if (isLoading) {
    return (
      <main className="admin-page">
        <section className="admin-hero">
          <p className="eyebrow">Panel administrativo</p>
          <h1>Cargando administración...</h1>
        </section>
      </main>
    );
  }

  if (message) {
    return (
      <main className="admin-page">
        <section className="admin-hero">
          <p className="eyebrow">Panel administrativo</p>
          <h1>No se pudo cargar</h1>
          <p>{message}</p>
        </section>
      </main>
    );
  }

  return (
    <AdminClient
      movies={movies}
      rooms={rooms}
      functions={functions}
      seats={seats}
      reservations={reservations}
    />
  );
}