import Link from "next/link";

export default function ProfilePage() {
  return (
    <main className="profile-page">
      <section className="profile-card">
        <p className="eyebrow">Mi cuenta</p>
        <h1>Perfil de usuario</h1>

        <div className="profile-info">
          <div>
            <span>Nombre</span>
            <strong>Usuario de prueba</strong>
          </div>

          <div>
            <span>Correo</span>
            <strong>usuario@primecinemas.com</strong>
          </div>

          <div>
            <span>Rol</span>
            <strong>Cliente</strong>
          </div>

          <div>
            <span>Estado</span>
            <strong>Activo</strong>
          </div>
        </div>

        <p className="profile-note">
          Esta pantalla está lista para conectarse con autenticación cuando se
          agregue seguridad con Spring Security y JWT.
        </p>

        <Link href="/" className="btn-primary-wide">
          Volver a cartelera
        </Link>
      </section>
    </main>
  );
}