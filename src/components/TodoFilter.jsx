import { useTodos } from "../context/TodoContext";

export const TodoFilter = () => {
  const { filter, setFilter } = useTodos();

  return (
    <div>
      <button onClick={() => setFilter("all")} disabled={filter === "all"}>Todas</button>
      <button onClick={() => setFilter("completed")} disabled={filter === "completed"}>Concluídas</button>
      <button onClick={() => setFilter("pending")} disabled={filter === "pending"}>Pendentes</button>
    </div>
  );
};
