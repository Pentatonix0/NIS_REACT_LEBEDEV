import { User } from "../types/user";

interface UserListProps {
  users: User[];
  selectedUserId: number | null;
  onSelectUser: (user: User) => void;
}

function UserList({ users, selectedUserId, onSelectUser }: UserListProps) {
  return (
    <div className="user-list">
      {users.map((user) => (
        <button
          key={user.id}
          className={`user-row ${selectedUserId === user.id ? "user-row-active" : ""}`}
          type="button"
          onClick={() => onSelectUser(user)}
        >
          <div>
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          <span className="row-action">Редактировать</span>
        </button>
      ))}
    </div>
  );
}

export default UserList;
