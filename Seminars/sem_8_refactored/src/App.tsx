import { useState } from 'react';
import { Trans, useTranslation } from '../node_modules/react-i18next';
import './App.css';

const getRandomInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

function App() {
    const { i18n, t } = useTranslation();
    const [count] = useState(() => getRandomInt(1, 10));
    const [lastMessageDate] = useState(() => new Date());

    return (
        <main className="app">
            <div className="message-card">
                <div className="message-card__top">
                    <span className="message-card__badge">{t('badge')}</span>
                    <button
                        className="message-card__switcher"
                        type="button"
                        onClick={() =>
                            void i18n.changeLanguage(
                                i18n.language === 'ru' ? 'en' : 'ru',
                            )
                        }
                        aria-label={t('switchLanguage')}
                    >
                        {t('languageLabel')}: {i18n.language.toUpperCase()}
                    </button>
                </div>

                <div className="message-card__content">
                    <h1 className="message-card__title">{t('title')}</h1>
                    <p className="message-card__subtitle">{t('subtitle')}</p>
                    <p className="message">
                        <Trans
                            i18nKey="unreadMessage"
                            count={count}
                            values={{ count, date: lastMessageDate }}
                            components={{
                                count: <span className="message__count" />,
                                date: <span className="message__date" />,
                            }}
                        />
                    </p>
                </div>
            </div>
        </main>
    );
}

export default App;
