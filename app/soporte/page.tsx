import Link from "next/link";

export default function SupportPage() {
  return (
    <main className="support-page">
      <section className="support-hero">
        <p className="eyebrow">Soporte técnico</p>
        <h1>Centro de ayuda</h1>
        <p>
          Encuentra respuestas rápidas sobre reservas, pagos, tickets digitales
          y validación de ingreso.
        </p>
      </section>

      <section className="support-grid">
        <article className="support-card">
          <h2>Reservas</h2>
          <p>
            Si tu reserva fue registrada correctamente, podrás verla en la
            pantalla de confirmación después del pago.
          </p>
        </article>

        <article className="support-card">
          <h2>Pago</h2>
          <p>
            Actualmente el pago es simulado para pruebas académicas. Al confirmar
            el pago, el sistema crea la reserva en la base de datos.
          </p>
        </article>

        <article className="support-card">
          <h2>Asientos</h2>
          <p>
            Cuando un asiento es reservado, queda marcado como ocupado y ya no
            puede ser seleccionado nuevamente.
          </p>
        </article>

        <article className="support-card">
          <h2>Ticket digital</h2>
          <p>
            La generación de QR real puede agregarse en una siguiente fase del
            backend.
          </p>
        </article>
      </section>

      <section className="faq-section">
        <h2>Preguntas frecuentes</h2>

        <details>
          <summary>¿Por qué no aparece una película en cartelera?</summary>
          <p>
            Puede estar desactivada en la base de datos. El endpoint
            GET /api/movies solo devuelve películas activas.
          </p>
        </details>

        <details>
          <summary>¿Por qué un asiento aparece ocupado?</summary>
          <p>
            Porque ya fue usado en una reserva. En la tabla seats su campo
            available queda en false.
          </p>
        </details>

        <details>
          <summary>¿El pago ya es real?</summary>
          <p>
            No. Por ahora el pago es simulado. El botón de confirmar pago crea
            una reserva real en el backend.
          </p>
        </details>

        <details>
          <summary>¿Dónde se guardan los datos?</summary>
          <p>
            Los datos se guardan en MySQL mediante el backend Spring Boot.
          </p>
        </details>
      </section>

      <div className="page-actions">
        <Link href="/" className="btn-primary-wide">
          Volver a cartelera
        </Link>
      </div>
    </main>
  );
}