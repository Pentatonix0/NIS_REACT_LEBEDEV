import { useEffect, useRef } from "react";

interface TaskHistoryProps {
  currentTaskTitle: string | null;
}

function TaskHistory({ currentTaskTitle }: TaskHistoryProps) {
  const previousTaskTitleRef = useRef<string | null>(null);
  const previousTaskTitle = previousTaskTitleRef.current;

  useEffect(() => {
    previousTaskTitleRef.current = currentTaskTitle;
  }, [currentTaskTitle]);

  return (
    <section className="card history-card">
      <div className="section-heading">
        <h2>Текущая и предыдущая задача</h2>
        <p>Значение предыдущей задачи сохраняется в `useRef` без лишнего ререндера.</p>
      </div>
      <div className="history-grid">
        <article>
          <span>Текущая</span>
          <strong>{currentTaskTitle ?? "Задача не выбрана"}</strong>
        </article>
        <article>
          <span>Предыдущая</span>
          <strong>{previousTaskTitle ?? "Пока нет предыдущей задачи"}</strong>
        </article>
      </div>
    </section>
  );
}

export default TaskHistory;
