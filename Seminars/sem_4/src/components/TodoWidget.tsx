import { FormEvent, useMemo, useState } from "react";
import styled from "styled-components";
import useLocalStorage from "../hooks/useLocalStorage";
import { ThemeName, TodoItem } from "../types/dashboard";

interface TodoWidgetProps {
  theme: ThemeName;
}

interface StyledProps {
  $themeMode: ThemeName;
}

interface TodoRowProps extends StyledProps {
  $completed: boolean;
}

const Widget = styled.section<StyledProps>`
  border-radius: 28px;
  padding: 24px;
  background: ${({ $themeMode }) =>
    $themeMode === "dark"
      ? "linear-gradient(180deg, rgba(15,23,42,0.95), rgba(30,41,59,0.92))"
      : "linear-gradient(180deg, rgba(255,255,255,0.96), rgba(246,249,255,0.95))"};
  box-shadow: ${({ $themeMode }) =>
    $themeMode === "dark"
      ? "0 24px 48px rgba(2,6,23,0.38)"
      : "0 20px 42px rgba(42,62,102,0.12)"};
  border: 1px solid
    ${({ $themeMode }) =>
      $themeMode === "dark" ? "rgba(148,163,184,0.18)" : "rgba(90,111,153,0.14)"};
`;

const Title = styled.h2<StyledProps>`
  margin: 0 0 8px;
  font-size: 1.6rem;
  color: ${({ $themeMode }) => ($themeMode === "dark" ? "#f8fafc" : "#17315f")};
`;

const Subtitle = styled.p<StyledProps>`
  margin: 0 0 18px;
  color: ${({ $themeMode }) => ($themeMode === "dark" ? "#cbd5e1" : "#60728f")};
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  margin-bottom: 10px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input<StyledProps>`
  width: 100%;
  border-radius: 16px;
  border: 1px solid
    ${({ $themeMode }) =>
      $themeMode === "dark" ? "rgba(148,163,184,0.2)" : "rgba(57,99,179,0.18)"};
  background: ${({ $themeMode }) => ($themeMode === "dark" ? "#0f172a" : "#f8fbff")};
  color: ${({ $themeMode }) => ($themeMode === "dark" ? "#f8fafc" : "#13243f")};
  padding: 14px 16px;
`;

const AddButton = styled.button`
  border: none;
  cursor: pointer;
  border-radius: 16px;
  padding: 14px 18px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #244785, #4e74c8);
`;

const ErrorText = styled.p`
  min-height: 24px;
  margin: 0 0 14px;
  color: #c24141;
  font-size: 0.95rem;
`;

const Summary = styled.div<StyledProps>`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 16px;
  color: ${({ $themeMode }) => ($themeMode === "dark" ? "#dbeafe" : "#274472")};
`;

const Badge = styled.span<StyledProps>`
  padding: 8px 12px;
  border-radius: 999px;
  background: ${({ $themeMode }) =>
    $themeMode === "dark" ? "rgba(59,130,246,0.16)" : "rgba(59,130,246,0.12)"};
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
`;

const ListItem = styled.li<TodoRowProps>`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  padding: 16px 18px;
  border-radius: 18px;
  border: 1px solid
    ${({ $themeMode, $completed }) =>
      $completed
        ? "rgba(34,197,94,0.2)"
        : $themeMode === "dark"
          ? "rgba(148,163,184,0.14)"
          : "rgba(90,111,153,0.14)"};
  background: ${({ $themeMode, $completed }) =>
    $completed
      ? "rgba(34,197,94,0.08)"
      : $themeMode === "dark"
        ? "rgba(15,23,42,0.75)"
        : "rgba(248,251,255,0.95)"};

  @media (max-width: 620px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const TodoText = styled.span<TodoRowProps>`
  flex: 1;
  font-weight: 600;
  color: ${({ $themeMode }) => ($themeMode === "dark" ? "#f8fafc" : "#17315f")};
  text-decoration: ${({ $completed }) => ($completed ? "line-through" : "none")};
  opacity: ${({ $completed }) => ($completed ? 0.68 : 1)};
`;

const ActionRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const SmallButton = styled.button<{ $variant: "primary" | "danger" }>`
  border: none;
  cursor: pointer;
  border-radius: 12px;
  padding: 10px 14px;
  font-weight: 700;
  color: ${({ $variant }) => ($variant === "primary" ? "#12315a" : "#8c1d2a")};
  background: ${({ $variant }) =>
    $variant === "primary" ? "rgba(191,219,254,0.85)" : "rgba(254,205,211,0.92)"};
`;

const EmptyState = styled.div<StyledProps>`
  padding: 20px;
  border-radius: 18px;
  text-align: center;
  background: ${({ $themeMode }) =>
    $themeMode === "dark" ? "rgba(15,23,42,0.7)" : "rgba(248,251,255,0.94)"};
  color: ${({ $themeMode }) => ($themeMode === "dark" ? "#cbd5e1" : "#60728f")};
`;

const initialTodos: TodoItem[] = [
  {
    id: "todo-1",
    text: "Подготовить компоненты dashboard",
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: "todo-2",
    text: "Проверить сохранение данных в localStorage",
    completed: true,
    createdAt: new Date().toISOString()
  }
];

function TodoWidget({ theme }: TodoWidgetProps) {
  const [todos, setTodos] = useLocalStorage<TodoItem[]>("sem4-todos", initialTodos);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = draft.trim();

    if (value.length < 3) {
      setError("Задача должна содержать минимум 3 символа.");
      return;
    }

    setTodos((prevTodos) => [
      {
        id: crypto.randomUUID(),
        text: value,
        completed: false,
        createdAt: new Date().toISOString()
      },
      ...prevTodos
    ]);
    setDraft("");
    setError("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <Widget id="todo" $themeMode={theme}>
      <Title $themeMode={theme}>To-Do список</Title>
      <Subtitle $themeMode={theme}>
        Реализован на `styled-components` с динамическим зачёркиванием выполненных задач.
      </Subtitle>

      <Form onSubmit={handleSubmit}>
        <Input
          $themeMode={theme}
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            if (error) {
              setError("");
            }
          }}
          placeholder="Добавьте новую задачу"
        />
        <AddButton type="submit">Добавить</AddButton>
      </Form>

      <ErrorText>{error}</ErrorText>

      <Summary $themeMode={theme}>
        <Badge $themeMode={theme}>Всего: {todos.length}</Badge>
        <Badge $themeMode={theme}>Выполнено: {completedCount}</Badge>
        <Badge $themeMode={theme}>Осталось: {todos.length - completedCount}</Badge>
      </Summary>

      {todos.length === 0 ? (
        <EmptyState $themeMode={theme}>Список пуст. Добавьте первую задачу.</EmptyState>
      ) : (
        <List>
          {todos.map((todo) => (
            <ListItem
              key={todo.id}
              $themeMode={theme}
              $completed={todo.completed}
            >
              <TodoText $themeMode={theme} $completed={todo.completed}>
                {todo.text}
              </TodoText>
              <ActionRow>
                <SmallButton
                  type="button"
                  $variant="primary"
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.completed ? "Вернуть" : "Готово"}
                </SmallButton>
                <SmallButton
                  type="button"
                  $variant="danger"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Удалить
                </SmallButton>
              </ActionRow>
            </ListItem>
          ))}
        </List>
      )}
    </Widget>
  );
}

export default TodoWidget;
