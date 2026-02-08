"use client";

import TodoCreateDialog from "@/components/todo/todo-create";
import TodoList from "@/components/todo/todo-list";
import { TodoProvider } from "@/context/todos/todo-provider";

const TodoPage = () => {
  return (
    <TodoProvider>
      <div className="mx-auto flex w-full flex-col items-center gap-2">
        <TodoCreateDialog />
        <hr className="w-full" />
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default TodoPage;
