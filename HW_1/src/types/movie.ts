export type MoviePalette = {
  background: string;
  accent: string;
  text: string;
};

export type Movie = {
  id: number;
  title: string;
  year: number;
  posterUrl: string;
  isFavorite: boolean;
  palette: MoviePalette;
};

export type FilterMode = 'all' | 'favorites';
export type ViewMode = 'grid' | 'list';
