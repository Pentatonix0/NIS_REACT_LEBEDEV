import type { Movie, ViewMode } from '../types/movie';

type MovieCardProps = {
  movie: Movie;
  viewMode: ViewMode;
  onFavoriteToggle: (movieId: number) => void;
};

export function MovieCard({
  movie,
  viewMode,
  onFavoriteToggle,
}: MovieCardProps) {
  return (
    <article
      className={
        viewMode === 'grid' ? 'movie-card movie-card--grid' : 'movie-card movie-card--list'
      }
    >
      <div
        className="movie-card__poster-wrap movie-card__poster-tile"
        style={{ background: movie.palette.background, color: movie.palette.text }}
        aria-label={`Цветовая карточка фильма ${movie.title}`}
      >
        <span
          className="movie-card__poster-glow"
          style={{ background: movie.palette.accent }}
          aria-hidden="true"
        />
        <span className="movie-card__poster-title">{movie.title}</span>
        <span className="movie-card__poster-year">{movie.year}</span>
      </div>

      <div className="movie-card__body">
        <div className="movie-card__meta">
          <span className="movie-card__year">{movie.year}</span>
          {movie.isFavorite ? (
            <span className="movie-card__favorite-tag">В избранном</span>
          ) : null}
        </div>

        <h2>{movie.title}</h2>

        <button
          type="button"
          className={
            movie.isFavorite
              ? 'favorite-button favorite-button--active'
              : 'favorite-button'
          }
          onClick={() => onFavoriteToggle(movie.id)}
          aria-pressed={movie.isFavorite}
          aria-label={
            movie.isFavorite
              ? `Убрать ${movie.title} из избранного`
              : `Добавить ${movie.title} в избранное`
          }
        >
          <span aria-hidden="true">{movie.isFavorite ? '★' : '☆'}</span>
          {movie.isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  );
}
