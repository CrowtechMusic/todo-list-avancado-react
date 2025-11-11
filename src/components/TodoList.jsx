import { useMemo } from "react";
import { useTodos } from "../context/TodoContext";
import { TodoItem } from "./TodoItem";

export const TodoList = () => {
  const { filteredTodos } = useTodos();

  const renderedList = useMemo(
    () => filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />),
    [filteredTodos]
  );

  return <ul>{renderedList}</ul>;
};
