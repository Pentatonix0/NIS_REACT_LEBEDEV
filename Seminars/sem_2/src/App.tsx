import { Component } from "react";
import TaskHistory from "./components/TaskHistory";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  deleted: boolean;
}

interface TodoAppState {
  tasks: Task[];
  currentTaskId: number | null;
}

class App extends Component<object, TodoAppState> {
  state: TodoAppState = {
    tasks: [
      { id: 1, title: "Подготовить конспект по React", completed: false, deleted: false },
      { id: 2, title: "Сделать практическое задание", completed: true, deleted: false },
      { id: 3, title: "Повторить useRef и props", completed: false, deleted: false }
    ],
    currentTaskId: 3
  };

  addTask = (title: string): void => {
    this.setState((prevState) => {
      const newTask: Task = {
        id: Date.now(),
        title,
        completed: false,
        deleted: false
      };

      return {
        tasks: [newTask, ...prevState.tasks],
        currentTaskId: newTask.id
      };
    });
  };

  removeTask = (taskId: number): void => {
    this.setState((prevState) => {
      const nextCurrentTaskId =
        prevState.currentTaskId === taskId
          ? prevState.tasks.find((task) => task.id !== taskId && !task.deleted)?.id ?? null
          : prevState.currentTaskId;

      return {
        tasks: prevState.tasks.map((task) =>
          task.id === taskId ? { ...task, deleted: true } : task
        ),
        currentTaskId: nextCurrentTaskId
      };
    });
  };

  toggleTaskCompletion = (taskId: number): void => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    }));
  };

  setCurrentTask = (taskId: number): void => {
    this.setState({ currentTaskId: taskId });
  };

  render() {
    const { tasks, currentTaskId } = this.state;
    const currentTask = tasks.find((task) => task.id === currentTaskId && !task.deleted) ?? null;
    const visibleTasks = tasks.filter((task) => !task.deleted);
    const completedTasks = visibleTasks.filter((task) => task.completed).length;

    const panelStyle = {
      background: "linear-gradient(135deg, rgba(24,39,75,0.96), rgba(56,87,140,0.92))",
      color: "#f4f7fb",
      borderRadius: "20px",
      padding: "24px",
      boxShadow: "0 18px 45px rgba(13, 24, 47, 0.16)"
    } satisfies React.CSSProperties;

    return (
      <main className="app-shell">
        <section className="hero">
          <div>
            <h1>ToDo List на классовых и функциональных компонентах</h1>
            <p className="hero-text">
              Родительский класс-компонент управляет состоянием задач, а функциональные
              компоненты отвечают за ввод, отображение и аналитику.
            </p>
          </div>
          <div style={panelStyle}>
            <p className="panel-caption">Быстрая сводка</p>
            <h2>{visibleTasks.length} активных задач</h2>
            <p>Выполнено: {completedTasks}</p>
            <p>Текущая задача: {currentTask ? currentTask.title : "не выбрана"}</p>
          </div>
        </section>

        <TaskInput onAddTask={this.addTask} />

        <TaskHistory currentTaskTitle={currentTask?.title ?? null} />

        <TaskList
          tasks={tasks}
          currentTaskId={currentTaskId}
          onDeleteTask={this.removeTask}
          onSelectTask={this.setCurrentTask}
          onToggleTask={this.toggleTaskCompletion}
        />
      </main>
    );
  }
}

export default App;
