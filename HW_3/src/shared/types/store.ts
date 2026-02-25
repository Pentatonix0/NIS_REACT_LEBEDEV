import type { Locale, ThemeMode } from '@/shared/types/common';

interface UserStateSchema {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
}

interface AuthStateSchema {
  accessToken: string | null;
  currentUser: UserStateSchema | null;
  isInitialized: boolean;
}

interface SettingsStateSchema {
  language: Locale;
  theme: ThemeMode;
  pageSize: number;
}

export interface RootStateSchema {
  auth: AuthStateSchema;
  settings: SettingsStateSchema;
  api: unknown;
}
