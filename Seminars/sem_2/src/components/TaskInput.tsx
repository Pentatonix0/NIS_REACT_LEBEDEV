import { FormEvent, useEffect, useRef, useState } from "react";

interface TaskInputProps {
  onAddTask: (title: string) => void;
}

function TaskInput({ onAddTask }: TaskInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedValue = value.trim();
    if (!trimmedValue) {
      inputRef.current?.focus();
      return;
    }

    onAddTask(trimmedValue);
    setValue("");
    inputRef.current?.focus();
  };

  return (
    <section className="card">
      <div className="section-heading">
        <h2>Добавить задачу</h2>
        <p>Поле автоматически получает фокус после каждого добавления через `useRef`.</p>
      </div>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          className="task-input"
          type="text"
          placeholder="Например, подготовить вопросы к семинару"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button className="primary-button" type="submit">
          Добавить
        </button>
      </form>
    </section>
  );
}

export default TaskInput;
