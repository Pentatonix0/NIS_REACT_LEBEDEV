export type ThemeName = "light" | "dark";

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export type FinanceEntryType = "income" | "expense";

export interface FinanceEntry {
  id: string;
  title: string;
  amount: number;
  type: FinanceEntryType;
  createdAt: string;
}

export interface WeatherCity {
  id: string;
  name: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: Array<{
    day: string;
    temperature: number;
    icon: string;
  }>;
}
