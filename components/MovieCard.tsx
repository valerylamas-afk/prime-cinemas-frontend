import Link from "next/link";
import type { Movie } from "@/types/cinema";

type MovieCardProps = {
  movie: Movie;
  index: number;
};

export function MovieCard({ movie, index }: MovieCardProps) {
  const imageUrl =
    movie.imageUrl ||
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80";

  return (
    <div className="card" style={{ animationDelay: `${index * 0.07}s` }}>
      <div className="card-img-wrap">
        <img src={imageUrl} alt={movie.title} loading="lazy" />
        <span className="card-clasificacion">{movie.classification}</span>
      </div>

      <div className="card-body">
        <div className="card-title">{movie.title}</div>

        <div className="card-meta">
          <span className="tag">{movie.genre}</span>

          <span className="meta-item">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="13" height="13">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {movie.durationMinutes} min
          </span>

          <span className="meta-item rating">
            <svg fill="currentColor" viewBox="0 0 24 24" width="13" height="13">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            {movie.classification}
          </span>
        </div>

        <div className="card-actions">
          <Link className="btn-detalles" href={`/detalles/${movie.id}`}>
            Ver Detalles
          </Link>

          <Link className="btn-comprar" href={`/detalles/${movie.id}`}>
            Comprar
          </Link>
        </div>
      </div>
    </div>
  );
}
