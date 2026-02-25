import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { getDefaultSettings, loadSettings } from '@/shared/lib/storage';
import type { Locale, ThemeMode } from '@/shared/types/common';

export interface SettingsState {
  language: Locale;
  theme: ThemeMode;
  pageSize: number;
}

const initialState: SettingsState = loadSettings();

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<Locale>) => {
      state.language = action.payload;
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload;
    },
    resetSettings: () => getDefaultSettings(),
  },
});

export const { setLanguage, setTheme, setPageSize, resetSettings } = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;

interface SettingsSliceState {
  settings: SettingsState;
}

export const selectSettings = (state: SettingsSliceState): SettingsState => state.settings;
export const selectSettingsLanguage = (state: SettingsSliceState): Locale => state.settings.language;
export const selectSettingsTheme = (state: SettingsSliceState): ThemeMode => state.settings.theme;
export const selectSettingsPageSize = (state: SettingsSliceState): number => state.settings.pageSize;
