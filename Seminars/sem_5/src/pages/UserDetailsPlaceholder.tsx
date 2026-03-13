function UserDetailsPlaceholder() {
  return (
    <div className="placeholder-card">
      <p className="section-kicker">Nested Route</p>
      <h2>Детальная страница пользователя</h2>
      <p>
        Выберите пользователя слева, чтобы открыть вложенную страницу и обновить его имя
        через событие Redux.
      </p>
    </div>
  );
}

export default UserDetailsPlaceholder;
