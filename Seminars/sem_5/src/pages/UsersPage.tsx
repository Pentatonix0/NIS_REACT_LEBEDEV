import { Outlet } from "react-router-dom";
import UserCard from "../components/UserCard";
import { useAppSelector } from "../app/hooks";
import { selectUsers } from "../features/users/usersSlice";

function UsersPage() {
  const users = useAppSelector(selectUsers);

  return (
    <section className="page-grid">
      <section className="panel-card">
        <div className="section-head">
          <div>
            <p className="section-kicker">Redux State</p>
            <h2>Список пользователей</h2>
          </div>
          <span className="count-chip">Всего: {users.length}</span>
        </div>

        <div className="users-grid">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </section>

      <section className="panel-card details-panel">
        <Outlet />
      </section>
    </section>
  );
}

export default UsersPage;
