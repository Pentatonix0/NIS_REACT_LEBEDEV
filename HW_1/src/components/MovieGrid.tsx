import type { Movie, ViewMode } from '../types/movie';
import { MovieCard } from './MovieCard';

type MovieGridProps = {
  movies: Movie[];
  viewMode: ViewMode;
  onFavoriteToggle: (movieId: number) => void;
};

export function MovieGrid({
  movies,
  viewMode,
  onFavoriteToggle,
}: MovieGridProps) {
  if (movies.length === 0) {
    return <p className="empty-state">Фильмов нет</p>;
  }

  return (
    <section
      className={viewMode === 'grid' ? 'movie-layout movie-layout--grid' : 'movie-layout movie-layout--list'}
      aria-live="polite"
    >
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          viewMode={viewMode}
          onFavoriteToggle={onFavoriteToggle}
        />
      ))}
    </section>
  );
}
