"use client";

import { useEffect, useState } from "react";

import TodoCreateDialog from "@/components/todo/todo-create";
import TodoListHeader from "@/components/todo/todo-header";
import TodoList from "@/components/todo/todo-list";
import { getTodos } from "@/lib/todos";
import { Todo } from "@/lib/types";

const TodoPage = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const localTodos = getTodos();
    setTodos(localTodos);
  }, []);

  return (
    <div className="mx-auto flex w-full flex-col items-center gap-2 px-2">
      <TodoCreateDialog todos={todos} setTodos={setTodos} />
      <hr className="w-full" />
      <TodoList todos={todos} />
    </div>
  );
};

export default TodoPage;
