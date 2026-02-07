"use client";
import { Dispatch, SetStateAction } from "react";

import { Todo } from "@/lib/types";

import TodoListHeader from "./todo-header";
import TodoItem from "./todo-item";

const TodoList = ({ todos }: { todos: Todo[] }) => {
  return (
    <div className="flex w-full flex-col items-center">
      <TodoListHeader />

      <div className="flex w-full max-w-2xl flex-col items-center gap-2">
        {todos.map((todo) => {
          return <TodoItem key={todo.id} todo={todo} />;
        })}
      </div>
    </div>
  );
};

export default TodoList;
