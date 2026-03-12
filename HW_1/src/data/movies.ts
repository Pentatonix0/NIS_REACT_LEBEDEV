import type { Movie } from '../types/movie';

export const initialMovies: Movie[] = [
  {
    id: 1,
    title: 'Интерстеллар',
    year: 2014,
    posterUrl: 'palette://interstellar',
    isFavorite: true,
    palette: {
      background:
        'linear-gradient(135deg, #0f172a 0%, #1d4ed8 52%, #67e8f9 100%)',
      accent: 'rgba(255, 255, 255, 0.82)',
      text: '#f8fbff',
    },
  },
  {
    id: 2,
    title: 'Начало',
    year: 2010,
    posterUrl: 'palette://inception',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #111827 0%, #334155 50%, #94a3b8 100%)',
      accent: 'rgba(226, 232, 240, 0.72)',
      text: '#f8fafc',
    },
  },
  {
    id: 3,
    title: 'Дюна',
    year: 2021,
    posterUrl: 'palette://dune',
    isFavorite: true,
    palette: {
      background:
        'linear-gradient(135deg, #3f2305 0%, #c2410c 55%, #fdba74 100%)',
      accent: 'rgba(255, 237, 213, 0.72)',
      text: '#fff7ed',
    },
  },
  {
    id: 4,
    title: 'Бегущий по лезвию 2049',
    year: 2017,
    posterUrl: 'palette://blade-runner-2049',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #431407 0%, #ea580c 52%, #fde68a 100%)',
      accent: 'rgba(255, 237, 213, 0.72)',
      text: '#fff7ed',
    },
  },
  {
    id: 5,
    title: 'Ла-Ла Ленд',
    year: 2016,
    posterUrl: 'palette://la-la-land',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #172554 0%, #7c3aed 52%, #fde047 100%)',
      accent: 'rgba(250, 250, 249, 0.78)',
      text: '#fffef7',
    },
  },
  {
    id: 6,
    title: 'Отель "Гранд Будапешт"',
    year: 2014,
    posterUrl: 'palette://grand-budapest',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #881337 0%, #ec4899 55%, #fbcfe8 100%)',
      accent: 'rgba(255, 241, 242, 0.8)',
      text: '#fffafc',
    },
  },
  {
    id: 7,
    title: 'Прибытие',
    year: 2016,
    posterUrl: 'palette://arrival',
    isFavorite: true,
    palette: {
      background:
        'linear-gradient(135deg, #1f2937 0%, #4b5563 50%, #d1d5db 100%)',
      accent: 'rgba(255, 255, 255, 0.7)',
      text: '#f9fafb',
    },
  },
  {
    id: 8,
    title: 'Одержимость',
    year: 2014,
    posterUrl: 'palette://whiplash',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #111827 0%, #991b1b 55%, #f59e0b 100%)',
      accent: 'rgba(254, 240, 138, 0.72)',
      text: '#fffdf5',
    },
  },
  {
    id: 9,
    title: 'Тёмный рыцарь',
    year: 2008,
    posterUrl: 'palette://the-dark-knight',
    isFavorite: true,
    palette: {
      background:
        'linear-gradient(135deg, #020617 0%, #0f172a 45%, #22d3ee 100%)',
      accent: 'rgba(165, 243, 252, 0.66)',
      text: '#ecfeff',
    },
  },
  {
    id: 10,
    title: 'Всё везде и сразу',
    year: 2022,
    posterUrl: 'palette://everything-everywhere',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #4c0519 0%, #be123c 45%, #fb7185 100%)',
      accent: 'rgba(255, 228, 230, 0.76)',
      text: '#fff1f2',
    },
  },
  {
    id: 11,
    title: 'Матрица',
    year: 1999,
    posterUrl: 'palette://the-matrix',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #052e16 0%, #166534 50%, #4ade80 100%)',
      accent: 'rgba(220, 252, 231, 0.72)',
      text: '#f0fdf4',
    },
  },
  {
    id: 12,
    title: 'Оппенгеймер',
    year: 2023,
    posterUrl: 'palette://oppenheimer',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #292524 0%, #b45309 52%, #fb923c 100%)',
      accent: 'rgba(255, 237, 213, 0.72)',
      text: '#fff7ed',
    },
  },
  {
    id: 13,
    title: 'Человек-паук: Через вселенные',
    year: 2018,
    posterUrl: 'palette://spider-verse',
    isFavorite: true,
    palette: {
      background:
        'linear-gradient(135deg, #172554 0%, #2563eb 46%, #f43f5e 100%)',
      accent: 'rgba(224, 231, 255, 0.72)',
      text: '#eff6ff',
    },
  },
  {
    id: 14,
    title: 'Безумный Макс: Дорога ярости',
    year: 2015,
    posterUrl: 'palette://mad-max',
    isFavorite: false,
    palette: {
      background:
        'linear-gradient(135deg, #431407 0%, #ea580c 48%, #facc15 100%)',
      accent: 'rgba(254, 240, 138, 0.68)',
      text: '#fffbeb',
    },
  },
];
