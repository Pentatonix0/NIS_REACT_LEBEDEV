export interface ExchangeRateApiResponse {
  result: "success" | "error";
  documentation?: string;
  terms_of_use?: string;
  time_last_update_unix?: number;
  time_last_update_utc?: string;
  base_code?: string;
  conversion_rates?: Record<string, number>;
  "error-type"?: string;
}

export interface CurrencyRate {
  code: "USD" | "EUR" | "GBP";
  label: string;
  value: number;
}
