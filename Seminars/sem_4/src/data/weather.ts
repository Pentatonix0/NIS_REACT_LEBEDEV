import { WeatherCity } from "../types/dashboard";

export const weatherCities: WeatherCity[] = [
  {
    id: "moscow",
    name: "Москва",
    temperature: 18,
    condition: "Переменная облачность",
    humidity: 61,
    windSpeed: 14,
    forecast: [
      { day: "Пн", temperature: 17, icon: "⛅" },
      { day: "Вт", temperature: 19, icon: "🌤️" },
      { day: "Ср", temperature: 16, icon: "🌦️" }
    ]
  },
  {
    id: "saint-petersburg",
    name: "Санкт-Петербург",
    temperature: 14,
    condition: "Морось и ветер",
    humidity: 73,
    windSpeed: 20,
    forecast: [
      { day: "Пн", temperature: 13, icon: "🌧️" },
      { day: "Вт", temperature: 14, icon: "🌫️" },
      { day: "Ср", temperature: 15, icon: "🌦️" }
    ]
  },
  {
    id: "kazan",
    name: "Казань",
    temperature: 21,
    condition: "Солнечно",
    humidity: 49,
    windSpeed: 11,
    forecast: [
      { day: "Пн", temperature: 20, icon: "☀️" },
      { day: "Вт", temperature: 22, icon: "🌤️" },
      { day: "Ср", temperature: 21, icon: "☀️" }
    ]
  }
];
