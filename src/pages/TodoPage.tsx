import React from "react";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import { useTodos } from "../hooks/useTodos";
import "./TodoPage.css";

export default function TodoPage() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();

  // Separate pending and completed tasks
  const pendingTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  return (
    <div className="todo-page">
      <h1>Task Manager</h1>

      <TodoInput onAdd={addTodo} />

      <div className="task-sections">
        <section className="task-section">
          <h2>Pending Tasks</h2>
          <TodoList todos={pendingTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </section>

        <section className="task-section">
          <h2>Completed Tasks</h2>
          <TodoList todos={completedTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </section>
      </div>
    </div>
  );
}
