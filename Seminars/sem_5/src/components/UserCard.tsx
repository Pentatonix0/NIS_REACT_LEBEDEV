import { Link } from "react-router-dom";
import { User } from "../types/user";

interface UserCardProps {
  user: User;
}

function UserCard({ user }: UserCardProps) {
  return (
    <article className="user-card">
      <div className="user-card-top">
        <div>
          <h3>{user.name}</h3>
          <p>{user.role}</p>
        </div>
        <span className="user-badge">{user.city}</span>
      </div>

      <div className="user-meta">
        <span>{user.email}</span>
      </div>

      <Link className="detail-link" to={`/users/${user.id}`}>
        Открыть профиль
      </Link>
    </article>
  );
}

export default UserCard;
