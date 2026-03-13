import { useRef, useState } from "react";
import { fetchUsersWithAxios, isAxiosAbortError } from "../api/axiosClient";
import { User } from "../types/user";

function AxiosPanel() {
  const controllerRef = useRef<AbortController | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState("Нажмите кнопку, чтобы выполнить Axios GET запрос.");
  const [loading, setLoading] = useState(false);

  const handleLoad = async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setStatus("Загрузка через Axios...");

    try {
      const data = await fetchUsersWithAxios(controller.signal);
      setUsers(data);
      setStatus(
        "Axios GET выполнен успешно. Interceptor автоматически добавил baseURL и Authorization."
      );
    } catch (error) {
      if (isAxiosAbortError(error)) {
        setStatus("Загрузка была отменена через AbortController.");
      } else {
        setStatus("Не удалось загрузить данные через Axios.");
      }
    } finally {
      setLoading(false);
      controllerRef.current = null;
    }
  };

  const handleAbort = () => {
    controllerRef.current?.abort();
  };

  return (
    <section className="panel-card">
      <div className="section-head">
        <div>
          <p className="section-kicker">Axios + AbortController</p>
          <h2>Отдельный запрос с возможностью отмены</h2>
        </div>
      </div>

      <div className="axios-actions">
        <button className="primary-button" type="button" onClick={handleLoad} disabled={loading}>
          {loading ? "Загрузка..." : "Загрузить пользователей через Axios"}
        </button>
        <button
          className="secondary-button"
          type="button"
          onClick={handleAbort}
          disabled={!loading}
        >
          Отменить загрузку
        </button>
      </div>

      <p className="status-text">{status}</p>

      <div className="axios-preview">
        {users.slice(0, 4).map((user) => (
          <article key={user.id} className="axios-preview-card">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AxiosPanel;
