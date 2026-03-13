import { useMemo, useState } from "react";
import AxiosPanel from "./components/AxiosPanel";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import {
  useCreateUserMutation,
  useGetUsersQuery,
  useUpdateUserMutation
} from "./features/users/usersApi";
import { User } from "./types/user";

function App() {
  const { data: users = [], isLoading, isError, refetch, isFetching } = useGetUsersQuery();
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [createSuccess, setCreateSuccess] = useState("");
  const [updateSuccess, setUpdateSuccess] = useState("");

  const selectedUser = useMemo(
    () => users.find((user) => user.id === selectedUserId) ?? users[0] ?? null,
    [selectedUserId, users]
  );

  const handleSelectUser = (user: User) => {
    setSelectedUserId(user.id);
    setUpdateSuccess("");
  };

  const handleCreateUser = async (values: { name: string; email: string }) => {
    await createUser(values).unwrap();
    setCreateSuccess("Пользователь успешно добавлен, список обновлён.");
    if (!selectedUserId) {
      setSelectedUserId(users[0]?.id ?? null);
    }
  };

  const handleUpdateUser = async (values: { name: string; email: string }) => {
    if (!selectedUser) {
      return;
    }

    await updateUser({
      id: selectedUser.id,
      name: values.name,
      email: values.email
    }).unwrap();

    setUpdateSuccess("Данные пользователя успешно обновлены.");
  };

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div>
          <h1>Список пользователей через RTK Query и Axios</h1>
          <p className="hero-copy">
            Проект работает с публичным REST API, показывает список пользователей, умеет
            добавлять и редактировать записи через RTK Query, а также демонстрирует Axios
            interceptors и отмену запросов через `AbortController`.
          </p>
        </div>

        <div className="hero-badges">
          <span>GET /users</span>
          <span>POST /users</span>
          <span>PUT /users/:id</span>
          <span>Axios + Cancel</span>
        </div>
      </section>

      <section className="top-grid">
        <UserForm
          mode="create"
          title="Добавление нового пользователя"
          submitLabel="Создать пользователя"
          loading={isCreating}
          successMessage={createSuccess}
          onSubmit={handleCreateUser}
        />

        <AxiosPanel />
      </section>

      <section className="content-grid">
        <section className="panel-card">
          <div className="section-head">
            <div>
              <p className="section-kicker">Данные API</p>
              <h2>Получение списка пользователей</h2>
            </div>
            <span className="inline-chip">Всего: {users.length}</span>
            <button className="secondary-button" type="button" onClick={() => refetch()}>
              {isFetching ? "Обновление..." : "Обновить список"}
            </button>
          </div>

          {isLoading ? <div className="placeholder">Загрузка пользователей...</div> : null}

          {isError ? (
            <div className="placeholder error-box">
              Не удалось получить пользователей. Проверьте сеть и попробуйте снова.
            </div>
          ) : null}

          {!isLoading && !isError ? (
            <UserList
              users={users}
              selectedUserId={selectedUser?.id ?? null}
              onSelectUser={handleSelectUser}
            />
          ) : null}
        </section>

        <UserForm
          mode="edit"
          title={
            selectedUser
              ? `Редактирование пользователя: ${selectedUser.name}`
              : "Выберите пользователя для редактирования"
          }
          submitLabel="Сохранить изменения"
          initialValues={
            selectedUser
              ? { name: selectedUser.name, email: selectedUser.email }
              : { name: "", email: "" }
          }
          loading={isUpdating}
          successMessage={updateSuccess}
          onSubmit={handleUpdateUser}
          selectedUser={selectedUser}
        />
      </section>
    </main>
  );
}

export default App;
