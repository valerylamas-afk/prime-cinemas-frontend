import Link from "next/link";

export default function ValidTicketPage() {
  return (
    <main className="valid-ticket-page">
      <section className="valid-ticket-card">
        <div className="success-icon">✓</div>
        <p className="eyebrow">Ticket validado</p>
        <h1>Ingreso autorizado</h1>

        <p>
          El ticket digital fue validado correctamente. Esta pantalla representa
          el resultado de validación del QR.
        </p>

        <Link href="/" className="btn-primary-wide">
          Volver a cartelera
        </Link>
      </section>
    </main>
  );
}