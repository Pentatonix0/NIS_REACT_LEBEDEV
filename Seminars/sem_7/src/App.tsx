import CurrencyRatesCard from "./components/CurrencyRatesCard";

function App() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <div>
          <h1>Курс валют к рублю на момент запроса</h1>
          <p className="hero-copy">
            Приложение получает данные со стороннего API при монтировании компонента и
            показывает курс доллара, евро и фунта стерлингов к рублю, а также время
            успешного получения информации в российской локали.
          </p>
        </div>

        <div className="hero-notes">
          <div>
            <span>Источник</span>
            <strong>ExchangeRate-API</strong>
          </div>
          <div>
            <span>Валюты</span>
            <strong>USD • EUR • GBP</strong>
          </div>
          <div>
            <span>Формат</span>
            <strong>ru-RU</strong>
          </div>
        </div>
      </section>

      <CurrencyRatesCard />
    </main>
  );
}

export default App;
