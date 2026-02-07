"use client";

import { useTodoContext } from "@/context/todos/todo-provider";

import TodoListHeader from "./todo-header";
import TodoItem from "./todo-item";

const TodoList = () => {
  const { todos } = useTodoContext();
  return (
    <div className="mt-2 flex w-full flex-col items-center gap-3">
      <TodoListHeader />

      <div className="flex w-full flex-col items-center gap-2">
        {todos.length === 0 && (
          <>
            <p>Whoops! No tasks found!</p>
          </>
        )}
        {todos.map((todo) => {
          return <TodoItem key={todo.id} todo={todo} />;
        })}
      </div>
    </div>
  );
};

export default TodoList;
