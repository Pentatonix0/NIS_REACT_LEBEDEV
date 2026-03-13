import UserForm from "./components/UserForm";

function App() {
  return (
    <main className="app-shell">
      <section className="intro-panel">
        <h2>Простая форма пользователя с полной валидацией</h2>
      </section>

      <UserForm />
    </main>
  );
}

export default App;
