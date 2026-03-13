import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <main className="app-shell">
      <header className="hero-card">
        <div>
          <h1>SPA для управления списком пользователей через Redux</h1>
          <p className="hero-copy">
            Приложение показывает список пользователей из Redux Store и позволяет менять имя
            на вложенной детальной странице пользователя.
          </p>
        </div>

        <nav className="hero-nav">
          <NavLink
            to="/users"
            className={({ isActive }) => `hero-link ${isActive ? "hero-link-active" : ""}`}
          >
            Список пользователей
          </NavLink>
        </nav>
      </header>

      <Outlet />
    </main>
  );
}

export default Layout;
