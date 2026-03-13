import { Task } from "../App";
import TaskListItem from "./TaskListItem";

interface TaskListProps {
  tasks: Task[];
  currentTaskId: number | null;
  onDeleteTask: (taskId: number) => void;
  onSelectTask: (taskId: number) => void;
  onToggleTask: (taskId: number) => void;
}

function TaskList({
  tasks,
  currentTaskId,
  onDeleteTask,
  onSelectTask,
  onToggleTask
}: TaskListProps) {
  const visibleTasksCount = tasks.filter((task) => !task.deleted).length;

  return (
    <section className="card">
      <div className="section-heading">
        <h2>Список задач</h2>
        <p>Каждая задача имеет уникальный `key`, а удалённые элементы скрываются условным рендерингом.</p>
      </div>

      {visibleTasksCount === 0 ? (
        <div className="empty-state">Список пуст. Добавьте первую задачу.</div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) =>
            task.deleted ? null : (
              <TaskListItem
                key={task.id}
                task={task}
                isCurrent={task.id === currentTaskId}
                onDeleteTask={onDeleteTask}
                onSelectTask={onSelectTask}
                onToggleTask={onToggleTask}
              />
            )
          )}
        </ul>
      )}
    </section>
  );
}

export default TaskList;
