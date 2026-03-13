import { useEffect, useMemo, useState } from "react";
import { CurrencyRate, ExchangeRateApiResponse } from "../types/currency";

const API_KEY = import.meta.env.VITE_EXCHANGE_RATE_API_KEY;

const CURRENCY_LABELS: Record<CurrencyRate["code"], string> = {
  USD: "Доллар США",
  EUR: "Евро",
  GBP: "Фунт стерлингов"
};

function formatRate(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function formatFullDate(date: Date): string {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "full",
    timeStyle: "medium"
  }).format(date);
}

function CurrencyRatesCard() {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [receivedAt, setReceivedAt] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchRates = async () => {
      if (!API_KEY) {
        setError("Не найден API key. Добавьте VITE_EXCHANGE_RATE_API_KEY в .env файл.");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/RUB`
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = (await response.json()) as ExchangeRateApiResponse;

        if (data.result !== "success" || !data.conversion_rates) {
          throw new Error(data["error-type"] ?? "Не удалось получить курсы валют.");
        }

        const nextRates: CurrencyRate[] = (["USD", "EUR", "GBP"] as const).map((code) => ({
          code,
          label: CURRENCY_LABELS[code],
          value: 1 / data.conversion_rates![code]
        }));

        if (!isMounted) {
          return;
        }

        setRates(nextRates);
        setReceivedAt(new Date());
      } catch (requestError) {
        if (!isMounted) {
          return;
        }

        const message =
          requestError instanceof Error
            ? requestError.message
            : "Произошла неизвестная ошибка при загрузке данных.";

        setError(`Не удалось загрузить курсы валют: ${message}`);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchRates();

    return () => {
      isMounted = false;
    };
  }, []);

  const formattedReceivedAt = useMemo(
    () => (receivedAt ? formatFullDate(receivedAt) : ""),
    [receivedAt]
  );

  return (
    <section className="panel-card">
      <div className="section-head">
        <div>
          <p className="section-kicker">ExchangeRate API</p>
          <h2>Курс валют к рублю</h2>
        </div>
        <span className="inline-chip">Локаль: ru-RU</span>
      </div>

      <p className="section-copy">
        Компонент отправляет запрос при монтировании, получает курсы USD, EUR и GBP и
        отображает их в российском формате числа и даты.
      </p>

      {isLoading ? <div className="placeholder-card">Загрузка курсов валют...</div> : null}

      {!isLoading && error ? <div className="error-card">{error}</div> : null}

      {!isLoading && !error ? (
        <>
          <div className="rates-grid">
            {rates.map((rate) => (
              <article key={rate.code} className="rate-card">
                <span className="rate-code">{rate.code}</span>
                <h3>{rate.label}</h3>
                <strong>{formatRate(rate.value)}</strong>
                <p>за 1 {rate.code}</p>
              </article>
            ))}
          </div>

          <div className="timestamp-card">
            <span>Данные получены</span>
            <strong>{formattedReceivedAt}</strong>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default CurrencyRatesCard;
