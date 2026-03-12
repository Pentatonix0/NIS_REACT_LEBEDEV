import { useEffect } from 'react';
import i18n from '@/app/i18n';
import { selectSettingsLanguage, selectSettingsTheme } from '@/features/settings/preferences';
import { useAppSelector } from '@/shared/hooks/useAppSelector';

export const useThemeLanguageSync = (): void => {
  const language = useAppSelector(selectSettingsLanguage);
  const theme = useAppSelector(selectSettingsTheme);

  useEffect(() => {
    document.documentElement.lang = language;
    void i18n.changeLanguage(language);
  }, [language]);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);
};
