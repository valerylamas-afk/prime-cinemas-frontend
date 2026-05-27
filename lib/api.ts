import type {
  AuthResponse,
  CheckoutResponse,
  CinemaFunction,
  Movie,
  Reservation,
  Room,
  Seat,
  SeatAvailability,
  TicketResponse,
  ValidateTicketResponse,
} from "@/types/cinema";
import { getAuthToken } from "@/lib/auth";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3006/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getAuthToken();

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Error HTTP ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function registerClient(data: {
  fullName: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}


export function login(data: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getMovies(): Promise<Movie[]> {
  return request<Movie[]>("/movies", { cache: "no-store" });
}

export function getMovieById(id: number): Promise<Movie> {
  return request<Movie>(`/movies/${id}`, { cache: "no-store" });
}

export function getRooms(): Promise<Room[]> {
  return request<Room[]>("/rooms", { cache: "no-store" });
}

export function getFunctions(): Promise<CinemaFunction[]> {
  return request<CinemaFunction[]>("/functions", { cache: "no-store" });
}

export function getFunctionById(id: number): Promise<CinemaFunction> {
  return request<CinemaFunction>(`/functions/${id}`, { cache: "no-store" });
}

export function getSeats(): Promise<Seat[]> {
  return request<Seat[]>("/seats", { cache: "no-store" });
}

export function getSeatById(id: number): Promise<Seat> {
  return request<Seat>(`/seats/${id}`, { cache: "no-store" });
}

export function getSeatsAvailabilityByFunction(
  functionId: number
): Promise<SeatAvailability[]> {
  return request<SeatAvailability[]>(
    `/seats/function/${functionId}/availability`,
    { cache: "no-store" }
  );
}

export function createReservation(data: {
  userId: number;
  functionId: number;
  seatId: number;
}): Promise<Reservation> {
  return request<Reservation>("/reservations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getReservationById(id: number): Promise<Reservation> {
  return request<Reservation>(`/reservations/${id}`, { cache: "no-store" });
}

export function createMovie(data: {
  title: string;
  genre: string;
  durationMinutes: number;
  classification: string;
  synopsis: string;
  imageUrl: string;
}): Promise<Movie> {
  return request<Movie>("/movies", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function createRoom(data: {
  name: string;
  capacity: number;
  roomType: string;
}): Promise<Room> {
  return request<Room>("/rooms", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function createFunction(data: {
  date: string;
  time: string;
  price: number;
  status: string;
  movieId: number;
  roomId: number;
}): Promise<CinemaFunction> {
  return request<CinemaFunction>("/functions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function createSeat(data: {
  rowLetter: string;
  seatNumber: number;
  roomId: number;
}): Promise<Seat> {
  return request<Seat>("/seats", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function createSeatsBatch(data: {
  roomId: number;
  startRowLetter: string;
  rowCount: number;
  seatsPerRow: number;
}): Promise<Seat[]> {
  return request<Seat[]>("/seats/batch", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getReservations(): Promise<Reservation[]> {
  return request<Reservation[]>("/reservations", { cache: "no-store" });
}

export function checkoutPayment(data: {
  userId: number;
  functionId: number;
  seatId: number;
  paymentMethod: string;
}): Promise<CheckoutResponse> {
  return request<CheckoutResponse>("/payments/checkout", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getTicketByReservationId(
  reservationId: number
): Promise<TicketResponse> {
  return request<TicketResponse>(`/tickets/reservation/${reservationId}`, {
    cache: "no-store",
  });
}

export function validateTicketByQrCode(data: {
  qrCode: string;
}): Promise<ValidateTicketResponse> {
  return request<ValidateTicketResponse>("/tickets/validate", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
