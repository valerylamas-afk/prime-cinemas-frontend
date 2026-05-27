export type Movie = {
  id: number;
  title: string;
  genre: string;
  durationMinutes: number;
  classification: string;
  synopsis: string | null;
  imageUrl: string | null;
  active: boolean;
};

export type Room = {
  id: number;
  name: string;
  capacity: number;
  roomType: string;
  active: boolean;
};

export type CinemaFunction = {
  id: number;
  date: string;
  time: string;
  price: number;
  status: string;
  movie: Movie;
  room: Room;
};

export type Seat = {
  id: number;
  rowLetter: string;
  seatNumber: number;
  available: boolean;
  room?: Room | null;
};

export type SeatAvailability = {
  id: number;
  rowLetter: string;
  seatNumber: number;
  available: boolean;
  roomId: number;
  roomName: string;
};

export type Reservation = {
  id: number;
  userId: number;
  status: string;
  active: boolean;
  seat: Seat;
  function: CinemaFunction;
};

export type CheckoutResponse = {
  reservationId: number;
  paymentId: number;
  ticketId: number;
  qrCode: string;
  reservationStatus: string;
  paymentStatus: string;
  ticketStatus: string;
  amount: number;
  paymentMethod: string;
  paidAt: string;
};

export type TicketResponse = {
  ticketId: number;
  reservationId: number;
  qrCode: string;
  ticketStatus: string;
  reservationStatus: string;
  movieTitle: string;
  roomName: string;
  functionDate: string;
  functionTime: string;
  seatCode: string;
  issuedAt: string;
  usedAt: string | null;
};

export type ValidateTicketResponse = {
  valid: boolean;
  message: string;
  ticket: TicketResponse | null;
};

export type UserRole = "CLIENT" | "ADMIN";

export type AuthResponse = {
  userId: number;
  fullName: string;
  email: string;
  role: UserRole;
  token: string;
};
