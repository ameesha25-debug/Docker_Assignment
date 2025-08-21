import React from "react";
import { Todo } from "../types";

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li>
      <span
  onClick={() => onToggle(todo.id)}
  className={todo.completed ? "completed" : ""}
>
  {todo.text}
</span>

      <button onClick={() => onDelete(todo.id)}>X</button>
    </li>
  );
}
