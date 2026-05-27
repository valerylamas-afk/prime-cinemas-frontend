import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { getFunctions, getMovieById } from "@/lib/api";

type MovieDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MovieDetailPage({ params }: MovieDetailPageProps) {
  const { id } = await params;
  const movieId = Number(id);

  const [movie, functions] = await Promise.all([
    getMovieById(movieId),
    getFunctions(),
  ]);

  const movieFunctions = functions.filter(
    (cinemaFunction) => cinemaFunction.movie.id === movieId
  );

  const imageUrl =
    movie.imageUrl ||
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900&q=80";

  return (
    <>
      <Navbar />

      <Link href="/" className="btn-back">
        ← Volver a cartelera
      </Link>

      <section className="pelicula-hero">
        <img src={imageUrl} alt={movie.title} />
        <div className="pelicula-hero-info">
          <h1>{movie.title}</h1>
          <div className="pelicula-hero-meta">
            <span className="tag">{movie.genre}</span>
            <span className="meta-item">{movie.durationMinutes} min</span>
            <span className="meta-item rating">{movie.classification}</span>
          </div>
        </div>
      </section>

      <main className="detalle-layout">
        <section>
          <div className="sinopsis">
            <h2>Sinopsis</h2>
            <p>{movie.synopsis || "Sin sinopsis disponible."}</p>
          </div>

          <div className="funciones">
            <h2>Funciones disponibles</h2>

            {movieFunctions.length === 0 ? (
              <p className="no-resultados">No hay funciones disponibles para esta película.</p>
            ) : (
              movieFunctions.map((cinemaFunction) => (
                <div className="funcion-card" key={cinemaFunction.id}>
                  <div>
                    <div>
                      <span className="funcion-hora">{cinemaFunction.time.slice(0, 5)}</span>
                      <span className="funcion-tipo">{cinemaFunction.room.roomType}</span>
                    </div>

                    <div className="funcion-info">
                      <span>{cinemaFunction.date}</span>
                      <span>{cinemaFunction.room.name}</span>
                      <span>{cinemaFunction.status}</span>
                    </div>
                  </div>

                  <div className="funcion-precio">
                    <div className="precio-label">Precio</div>
                    <div className="precio-valor">Bs {cinemaFunction.price}</div>
                  </div>

                  <Link className="btn-asientos" href={`/asientos/${cinemaFunction.id}`}>
                    Elegir asientos
                  </Link>
                </div>
              ))
            )}
          </div>
        </section>

        <aside className="detalle-imagen">
          <img src={imageUrl} alt={movie.title} />
        </aside>
      </main>
    </>
  );
}
