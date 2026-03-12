import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/app/i18n/locales/en/common.json';
import ru from '@/app/i18n/locales/ru/common.json';
import { loadSettings } from '@/shared/lib/storage';

const initialLanguage = loadSettings().language;

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
