import i18n from 'i18next';
import { initReactI18next } from '../node_modules/react-i18next';

const resources = {
    ru: {
        translation: {
            badge: 'i18n + pluralization',
            title: 'Уведомления',
            subtitle:
                'Текст формируется через i18next: библиотека сама обрабатывает plural forms и интерполяцию даты.',
            unreadMessage_one:
                'У вас <count>{{count}}</count> непрочитанное сообщение <date>({{date, shortDate}})</date>',
            unreadMessage_few:
                'У вас <count>{{count}}</count> непрочитанных сообщения <date>({{date, shortDate}})</date>',
            unreadMessage_many:
                'У вас <count>{{count}}</count> непрочитанных сообщений <date>({{date, shortDate}})</date>',
            unreadMessage_other:
                'У вас <count>{{count}}</count> непрочитанных сообщений <date>({{date, shortDate}})</date>',
            switchLanguage: 'Переключить язык',
            languageLabel: 'Язык интерфейса',
        },
    },
    en: {
        translation: {
            badge: 'i18n + pluralization',
            title: 'Notifications',
            subtitle:
                'The text is generated with i18next: the library handles plural forms and date interpolation for you.',
            unreadMessage_one:
                'You have <count>{{count}}</count> unread message <date>({{date, shortDate}})</date>',
            unreadMessage_other:
                'You have <count>{{count}}</count> unread messages <date>({{date, shortDate}})</date>',
            switchLanguage: 'Switch language',
            languageLabel: 'Interface language',
        },
    },
} as const;

void i18n.use(initReactI18next).init({
    resources,
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
        escapeValue: false,
        format: (value, format, lng) => {
            if (value instanceof Date && format === 'shortDate') {
                return new Intl.DateTimeFormat(
                    lng === 'en' ? 'en-GB' : 'ru-RU',
                    {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                    },
                ).format(value);
            }

            return String(value);
        },
    },
});

export default i18n;
