"use client";

import { useTodoContext } from "@/context/todos/todo-provider";

import TodoListHeader from "./todo-header";
import TodoItem from "./todo-item";

const TodoList = () => {
  const { todos } = useTodoContext();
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
