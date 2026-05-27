"use client";

import { useMemo, useState } from "react";
import type { Movie } from "@/types/cinema";
import { MovieCard } from "@/components/MovieCard";

type MovieGridProps = {
  movies: Movie[];
};

const FILTERS = ["Todos", "Ciencia Ficción", "Acción", "Drama", "Comedia"];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function MovieGrid({ movies }: MovieGridProps) {
  const [activeFilter, setActiveFilter] = useState("Todos");

  const filteredMovies = useMemo(() => {
    if (activeFilter === "Todos") {
      return movies;
    }

    const selected = normalize(activeFilter);

    return movies.filter((movie) => normalize(movie.genre) === selected);
  }, [activeFilter, movies]);

  return (
    <>
      <div className="filtros">
        <span className="filtros-label">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filtrar:
        </span>

        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filtro-btn ${activeFilter === filter ? "activo" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="peliculas-grid" id="grid">
        {filteredMovies.length === 0 ? (
          <div className="no-resultados">
            <p>No hay películas en esta categoría.</p>
          </div>
        ) : (
          filteredMovies.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))
        )}
      </div>
    </>
  );
}
