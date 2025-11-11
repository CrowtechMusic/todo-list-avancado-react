import { memo } from "react";
import { useTodos } from "../context/TodoContext";

export const TodoItem = memo(({ todo }) => {
  const { toggleTodo, removeTodo } = useTodos();

  return (
    <li>
      <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
      <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>{todo.text}</span>
      <button onClick={() => removeTodo(todo.id)}>❌</button>
    </li>
  );
});
