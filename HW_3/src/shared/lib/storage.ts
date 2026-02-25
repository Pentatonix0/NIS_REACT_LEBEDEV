import { STORAGE_KEYS } from '@/shared/config/storage';
import type { Locale, ThemeMode } from '@/shared/types/common';

export interface PersistedSettings {
  language: Locale;
  theme: ThemeMode;
  pageSize: number;
}

const DEFAULT_SETTINGS: PersistedSettings = {
  language: 'ru',
  theme: 'light',
  pageSize: 12,
};

export const getDefaultSettings = (): PersistedSettings => DEFAULT_SETTINGS;

export const loadAccessToken = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEYS.accessToken);
  } catch {
    return null;
  }
};

export const saveAccessToken = (token: string | null): void => {
  try {
    if (token) {
      localStorage.setItem(STORAGE_KEYS.accessToken, token);
      return;
    }

    localStorage.removeItem(STORAGE_KEYS.accessToken);
  } catch {
    // Ignore storage errors in private mode
  }
};

export const loadSettings = (): PersistedSettings => {
  try {
    const rawSettings = localStorage.getItem(STORAGE_KEYS.settings);
    if (!rawSettings) {
      return DEFAULT_SETTINGS;
    }

    const parsed = JSON.parse(rawSettings) as Partial<PersistedSettings>;

    const language = parsed.language === 'en' ? 'en' : 'ru';
    const theme = parsed.theme === 'dark' ? 'dark' : 'light';
    const pageSize =
      typeof parsed.pageSize === 'number' && parsed.pageSize > 0 && parsed.pageSize <= 50
        ? parsed.pageSize
        : DEFAULT_SETTINGS.pageSize;

    return { language, theme, pageSize };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = (settings: PersistedSettings): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch {
    // Ignore storage errors in private mode
  }
};
