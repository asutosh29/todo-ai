import { randomUUID } from "crypto";

import TodoCreateDialog from "@/components/todo/todo-create";
import TodoList from "@/components/todo/todo-list";

const TodoPage = () => {
  return (
    <div className="flex flex-col items-center gap-2">
      <h1 className="text-4xl font-bold">TODOS</h1>
      <TodoCreateDialog />
      <hr className="w-full" />
      <TodoList />
    </div>
  );
};

export default TodoPage;
