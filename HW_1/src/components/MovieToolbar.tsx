import type { ChangeEventHandler, RefObject } from 'react';
import type { FilterMode, ViewMode } from '../types/movie';

type MovieToolbarProps = {
  activeFilter: FilterMode;
  activeView: ViewMode;
  totalCount: number;
  favoriteCount: number;
  inputRef: RefObject<HTMLInputElement | null>;
  onFilterChange: (filterMode: FilterMode) => void;
  onSearchChange: ChangeEventHandler<HTMLInputElement>;
  onViewChange: (viewMode: ViewMode) => void;
};

export function MovieToolbar({
  activeFilter,
  activeView,
  totalCount,
  favoriteCount,
  inputRef,
  onFilterChange,
  onSearchChange,
  onViewChange,
}: MovieToolbarProps) {
  return (
    <section className="toolbar">
      <div className="toolbar__group">
        <span className="toolbar__label">Фильтр</span>
        <div className="segmented-control" role="group" aria-label="Фильтр">
          <button
            type="button"
            className={activeFilter === 'all' ? 'segment is-active' : 'segment'}
            onClick={() => onFilterChange('all')}
            aria-pressed={activeFilter === 'all'}
          >
            Все
            <span className="segment__badge">{totalCount}</span>
          </button>
          <button
            type="button"
            className={
              activeFilter === 'favorites' ? 'segment is-active' : 'segment'
            }
            onClick={() => onFilterChange('favorites')}
            aria-pressed={activeFilter === 'favorites'}
          >
            Только избранные
            <span className="segment__badge">{favoriteCount}</span>
          </button>
        </div>
      </div>

      <label className="search-field">
        <span className="toolbar__label">Поиск по названию</span>
        <input
          ref={inputRef}
          type="text"
          placeholder="Например, Дюна"
          onChange={onSearchChange}
        />
      </label>

      <div className="toolbar__group">
        <span className="toolbar__label">Отображение</span>
        <div className="segmented-control" role="group" aria-label="Вид">
          <button
            type="button"
            className={activeView === 'grid' ? 'segment is-active' : 'segment'}
            onClick={() => onViewChange('grid')}
            aria-label="Плитка"
            aria-pressed={activeView === 'grid'}
          >
            Плитка
          </button>
          <button
            type="button"
            className={activeView === 'list' ? 'segment is-active' : 'segment'}
            onClick={() => onViewChange('list')}
            aria-label="Список"
            aria-pressed={activeView === 'list'}
          >
            Список
          </button>
        </div>
      </div>
    </section>
  );
}
