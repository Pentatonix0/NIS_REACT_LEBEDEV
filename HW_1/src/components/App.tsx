import { useMemo, useRef, useState } from 'react';
import { initialMovies } from '../data/movies';
import type { FilterMode, Movie, ViewMode } from '../types/movie';
import { MovieGrid } from './MovieGrid';
import { MovieToolbar } from './MovieToolbar';

export default function App() {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchRefreshToken, setSearchRefreshToken] = useState(0);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchQueryRef = useRef('');

  const favoriteCount = useMemo(
    () => movies.filter((movie) => movie.isFavorite).length,
    [movies],
  );

  const filteredMovies = useMemo(() => {
    const normalizedQuery = searchQueryRef.current.trim().toLowerCase();

    return movies.filter((movie) => {
      const passesFavoriteFilter =
        filterMode === 'all' ? true : movie.isFavorite;
      const passesSearchFilter = movie.title
        .toLowerCase()
        .includes(normalizedQuery);

      return passesFavoriteFilter && passesSearchFilter;
    });
  }, [filterMode, movies, searchRefreshToken]);

  const handleFavoriteToggle = (movieId: number) => {
    setMovies((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === movieId
          ? { ...movie, isFavorite: !movie.isFavorite }
          : movie,
      ),
    );
  };

  const handleSearchChange = () => {
    searchQueryRef.current = searchInputRef.current?.value ?? '';
    setSearchRefreshToken((currentValue) => currentValue + 1);
  };

  return (
    <div className="app-shell">
      <main className="app">
        <section className="hero">
          <div className="hero__content">
            <h1>Каталог фильмов с избранным</h1>
            <p>
              Каталог хранится в коде, фильмы можно искать, фильтровать по
              избранному и переключать между режимами плитки и списка.
            </p>
          </div>

          <div className="hero__stats" aria-label="Статистика каталога">
            <div className="stat-card">
              <span className="stat-card__label">Всего фильмов</span>
              <strong>{movies.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">В избранном</span>
              <strong>{favoriteCount}</strong>
            </div>
          </div>
        </section>

        <MovieToolbar
          activeFilter={filterMode}
          activeView={viewMode}
          totalCount={movies.length}
          favoriteCount={favoriteCount}
          inputRef={searchInputRef}
          onFilterChange={setFilterMode}
          onSearchChange={handleSearchChange}
          onViewChange={setViewMode}
        />

        <MovieGrid
          movies={filteredMovies}
          viewMode={viewMode}
          onFavoriteToggle={handleFavoriteToggle}
        />
      </main>
    </div>
  );
}
