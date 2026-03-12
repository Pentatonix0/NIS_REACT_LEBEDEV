import { useTranslation } from 'react-i18next';
import {
  selectSettingsLanguage,
  selectSettingsPageSize,
  selectSettingsTheme,
  setLanguage,
  setPageSize,
  setTheme,
} from '@/features/settings/preferences';
import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { Card } from '@/shared/ui/card';
import { Select, type SelectOption } from '@/shared/ui/select';
import './settings-page.css';

const PAGE_SIZE_OPTIONS: SelectOption[] = [
  { value: '6', label: '6' },
  { value: '12', label: '12' },
  { value: '18', label: '18' },
  { value: '24', label: '24' },
];

const SettingsPage = (): JSX.Element => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const language = useAppSelector(selectSettingsLanguage);
  const theme = useAppSelector(selectSettingsTheme);
  const pageSize = useAppSelector(selectSettingsPageSize);

  const languageOptions: SelectOption[] = [
    { value: 'ru', label: t('settings.languageRu') },
    { value: 'en', label: t('settings.languageEn') },
  ];

  const themeOptions: SelectOption[] = [
    { value: 'light', label: t('settings.themeLight') },
    { value: 'dark', label: t('settings.themeDark') },
  ];

  return (
    <section className="settings-page">
      <h1>{t('settings.title')}</h1>

      <Card className="settings-page__card">
        <Select
          label={t('settings.language')}
          value={language}
          options={languageOptions}
          onChange={(value) => dispatch(setLanguage(value === 'en' ? 'en' : 'ru'))}
        />

        <Select
          label={t('settings.theme')}
          value={theme}
          options={themeOptions}
          onChange={(value) => dispatch(setTheme(value === 'dark' ? 'dark' : 'light'))}
        />

        <Select
          label={t('settings.pageSize')}
          value={String(pageSize)}
          options={PAGE_SIZE_OPTIONS}
          onChange={(value) => dispatch(setPageSize(Number(value)))}
        />
      </Card>
    </section>
  );
};

export default SettingsPage;
