import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { selectUserById, updateUserName } from "../features/users/usersSlice";

function UserDetailsPage() {
  const { userId = "" } = useParams();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => selectUserById(state, userId));
  const [name, setName] = useState(user?.name ?? "");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const normalizedName = useMemo(() => name.trim(), [name]);

  useEffect(() => {
    setName(user?.name ?? "");
    setError("");
    setSuccessMessage("");
  }, [user?.id, user?.name]);

  if (!user) {
    return (
      <div className="placeholder-card">
        <h2>Пользователь не найден</h2>
        <p>Проверьте ссылку или вернитесь к списку пользователей.</p>
        <Link className="back-link" to="/users">
          Вернуться к списку
        </Link>
      </div>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (normalizedName.length < 3) {
      setError("Имя должно содержать минимум 3 символа.");
      setSuccessMessage("");
      return;
    }

    dispatch(updateUserName({ id: user.id, name: normalizedName }));
    setError("");
    setSuccessMessage("Имя пользователя успешно обновлено.");
  };

  return (
    <div className="details-card">
      <div className="section-head details-head">
        <div>
          <p className="section-kicker">Nested Profile</p>
          <h2>{user.name}</h2>
        </div>
        <Link className="back-link" to="/users">
          Назад
        </Link>
      </div>

      <div className="profile-summary">
        <div>
          <span>Email</span>
          <strong>{user.email}</strong>
        </div>
        <div>
          <span>Роль</span>
          <strong>{user.role}</strong>
        </div>
        <div>
          <span>Город</span>
          <strong>{user.city}</strong>
        </div>
      </div>

      <form className="edit-form" onSubmit={handleSubmit}>
        <label htmlFor="name" className="field-label">
          Новое имя пользователя
        </label>
        <input
          id="name"
          className={`field-input ${error ? "field-input-error" : ""}`}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (error) {
              setError("");
            }
            if (successMessage) {
              setSuccessMessage("");
            }
          }}
          placeholder="Введите новое имя"
        />
        <p className="hint-text">
          Сохранение использует событие `updateUserName`, а данные берутся через селектор
          `selectUserById`.
        </p>
        <button className="primary-button" type="submit">
          Обновить имя
        </button>
        <p className="feedback error-text">{error}</p>
        <p className="feedback success-text">{successMessage}</p>
      </form>
    </div>
  );
}

export default UserDetailsPage;
