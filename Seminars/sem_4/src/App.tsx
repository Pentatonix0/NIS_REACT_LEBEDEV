import { useEffect } from "react";
import FinanceWidget from "./components/FinanceWidget";
import Header from "./components/Header";
import TodoWidget from "./components/TodoWidget";
import WeatherWidget from "./components/WeatherWidget";
import useLocalStorage from "./hooks/useLocalStorage";
import { ThemeName } from "./types/dashboard";

function App() {
  const [theme, setTheme] = useLocalStorage<ThemeName>("sem4-theme", "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <main className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"))}
      />

      <section className="hero-card">
        <div>
          <h2>Dashboard с разными подходами к стилизации</h2>
          <p>
            В одном проекте объединены CSS Modules (SCSS), styled-components, TailwindCSS и
            inline styles. Данные задач, финансов и выбранной темы сохраняются между
            перезагрузками.
          </p>
        </div>
        <div className="hero-stats">
          <div>
            <span>Стилизация</span>
            <strong>4 подхода</strong>
          </div>
          <div>
            <span>Сохранение</span>
            <strong>localStorage</strong>
          </div>
          <div>
            <span>Тема</span>
            <strong>{theme === "light" ? "Светлая" : "Тёмная"}</strong>
          </div>
        </div>
      </section>

      <section className="dashboard-row">
        <TodoWidget theme={theme} />
      </section>

      <section className="dashboard-row">
        <WeatherWidget theme={theme} />
      </section>

      <FinanceWidget theme={theme} />
    </main>
  );
}

export default App;
