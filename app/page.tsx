import { MovieGrid } from "@/components/MovieGrid";
import { Navbar } from "@/components/Navbar";
import { getMovies } from "@/lib/api";
import type { Movie } from "@/types/cinema";

export default async function HomePage() {
  let movies: Movie[] = [];
  let errorMessage = "";

  try {
    movies = await getMovies();
  } catch {
    errorMessage =
      "No se pudo conectar con el backend. Verifica que Spring Boot esté corriendo en http://localhost:3006.";
  }

  return (
    <>
      <Navbar />

      <section className="hero">
        <h2>Cartelera</h2>
        <p>Descubre las mejores películas en Prime Cinemas</p>
      </section>

      {errorMessage ? (
        <div className="peliculas-grid">
          <div className="no-resultados">
            <p>{errorMessage}</p>
          </div>
        </div>
      ) : (
        <MovieGrid movies={movies} />
      )}

      <footer>© 2026 Prime Cinemas — Cochabamba, Bolivia</footer>
    </>
  );
}
