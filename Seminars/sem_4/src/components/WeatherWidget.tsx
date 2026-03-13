import { useMemo, useState } from "react";
import { weatherCities } from "../data/weather";
import { ThemeName } from "../types/dashboard";

interface WeatherWidgetProps {
  theme: ThemeName;
}

function WeatherWidget({ theme }: WeatherWidgetProps) {
  const [selectedCityId, setSelectedCityId] = useState(weatherCities[0].id);

  const selectedCity = useMemo(
    () => weatherCities.find((city) => city.id === selectedCityId) ?? weatherCities[0],
    [selectedCityId]
  );

  const shellClass =
    theme === "dark"
      ? "rounded-[28px] border border-slate-700/70 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/30"
      : "rounded-[28px] border border-sky-100 bg-white/95 p-6 shadow-xl shadow-slate-200/60";

  const textClass = theme === "dark" ? "text-slate-100" : "text-slate-900";
  const mutedClass = theme === "dark" ? "text-slate-300" : "text-slate-500";
  const panelClass =
    theme === "dark"
      ? "rounded-3xl bg-gradient-to-br from-cyan-500/20 to-slate-800 p-5 ring-1 ring-white/10"
      : "rounded-3xl bg-gradient-to-br from-sky-100 to-indigo-50 p-5 ring-1 ring-sky-100";
  const statCardClass =
    theme === "dark"
      ? "rounded-2xl bg-slate-800/80 px-4 py-3 text-slate-100"
      : "rounded-2xl bg-slate-50 px-4 py-3 text-slate-900";

  return (
    <section id="weather" className={shellClass}>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className={`mb-2 text-2xl font-bold ${textClass}`}>Виджет погоды</h2>
          <p className={`max-w-xl ${mutedClass}`}>
            Этот блок собран с помощью TailwindCSS и демонстрирует utility-классы для
            сетки, карточек и адаптивных состояний.
          </p>
        </div>

        <label className={`flex flex-col gap-2 text-sm font-semibold ${mutedClass}`}>
          Выберите город
          <select
            className={`rounded-2xl border px-4 py-3 outline-none ${
              theme === "dark"
                ? "border-slate-700 bg-slate-950 text-slate-100"
                : "border-slate-200 bg-white text-slate-900"
            }`}
            value={selectedCityId}
            onChange={(event) => setSelectedCityId(event.target.value)}
          >
            {weatherCities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_210px]">
        <div className={panelClass}>
          <div className="mb-6 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
            <div className="min-w-0 max-w-[360px]">
              <p className={`mb-2 text-sm uppercase tracking-[0.16em] ${mutedClass}`}>
                Сегодня
              </p>
              <h3 className={`mb-1 text-3xl font-bold ${textClass}`}>{selectedCity.name}</h3>
              <p className={`max-w-[18rem] text-base leading-snug ${mutedClass}`}>
                {selectedCity.condition}
              </p>
            </div>
            <div
              className={`justify-self-start text-5xl leading-none font-black sm:justify-self-end sm:text-6xl ${textClass}`}
            >
              {selectedCity.temperature}°C
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className={`${statCardClass} min-h-[112px] min-w-0`}>
              <p className={`mb-2 text-[0.72rem] uppercase tracking-[0.12em] ${mutedClass}`}>
                Влажность
              </p>
              <strong className="text-lg">{selectedCity.humidity}%</strong>
            </div>
            <div className={`${statCardClass} min-h-[112px] min-w-0`}>
              <p className={`mb-2 text-[0.72rem] uppercase tracking-[0.12em] ${mutedClass}`}>
                Ветер
              </p>
              <strong className="text-lg leading-tight">{selectedCity.windSpeed} км/ч</strong>
            </div>
            <div className={`${statCardClass} min-h-[112px] min-w-0`}>
              <p className={`mb-2 text-[0.72rem] uppercase tracking-[0.12em] ${mutedClass}`}>
                Комфорт
              </p>
              <strong className="text-base leading-tight sm:text-lg">
                {selectedCity.temperature >= 20 ? "Тепло" : "Прохладно"}
              </strong>
            </div>
          </div>
        </div>

        <div className="grid w-full max-w-[210px] gap-3 justify-self-end">
          {selectedCity.forecast.map((day) => (
            <article
              key={day.day}
              className={`flex items-center justify-between rounded-2xl px-4 py-4 transition-transform hover:-translate-y-0.5 ${
                theme === "dark"
                  ? "bg-slate-800/80 text-slate-100 ring-1 ring-white/10"
                  : "bg-slate-50 text-slate-900 ring-1 ring-slate-100"
              }`}
            >
              <div>
                <p className={`mb-1 text-sm ${mutedClass}`}>{day.day}</p>
                <strong className="text-lg">{day.temperature}°C</strong>
              </div>
              <span className="text-[2rem]">{day.icon}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WeatherWidget;
