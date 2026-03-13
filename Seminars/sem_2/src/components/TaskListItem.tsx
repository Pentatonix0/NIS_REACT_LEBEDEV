import { Task } from "../App";

interface TaskListItemProps {
  task: Task;
  isCurrent: boolean;
  onDeleteTask: (taskId: number) => void;
  onSelectTask: (taskId: number) => void;
  onToggleTask: (taskId: number) => void;
}

function TaskListItem({
  task,
  isCurrent,
  onDeleteTask,
  onSelectTask,
  onToggleTask
}: TaskListItemProps) {
  return (
    <li className={`task-item ${task.completed ? "task-item-completed" : ""}`}>
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <button className="task-title-button" type="button" onClick={() => onSelectTask(task.id)}>
          {task.title}
        </button>
      </label>

      <div className="task-meta">
        {isCurrent ? <span className="task-badge">Текущая</span> : null}
        {task.completed ? <span className="task-badge success">Выполнена</span> : null}
        <button className="delete-button" type="button" onClick={() => onDeleteTask(task.id)}>
          Удалить
        </button>
      </div>
    </li>
  );
}

export default TaskListItem;
