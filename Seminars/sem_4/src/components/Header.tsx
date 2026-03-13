import { ThemeName } from "../types/dashboard";
import styles from "./Header.module.scss";

interface HeaderProps {
  theme: ThemeName;
  onToggleTheme: () => void;
}

function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className={`${styles.header} ${theme === "dark" ? styles.dark : ""}`}>
      <div className={styles.brand}>
        <p className={styles.eyebrow}>Personal Dashboard</p>
        <h1 className={styles.title}>Мини-dashboard с сохранением данных</h1>
        <p className={styles.subtitle}>
          Разные способы стилизации, валидация форм и хранение состояния между перезагрузками.
        </p>
      </div>

      <nav className={styles.nav}>
        <a className={styles.navLink} href="#todo">
          To-Do
        </a>
        <a className={styles.navLink} href="#weather">
          Погода
        </a>
        <a className={styles.navLink} href="#finance">
          Финансы
        </a>
        <button className={styles.themeButton} type="button" onClick={onToggleTheme}>
          {theme === "light" ? "Тёмная тема" : "Светлая тема"}
        </button>
      </nav>
    </header>
  );
}

export default Header;
