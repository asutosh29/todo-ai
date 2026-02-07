"use client";
import { useEffect, useState } from "react";

import TodoItem from "./todo-item";

const TodoList = () => {
  const [todo, setTodo] = useState([
    { id: 1, title: "t1", decription: "d1" },
    { id: 1, title: "t1", decription: "d1" },
    { id: 1, title: "t1", decription: "d1" },
    { id: 1, title: "t1", decription: "d1" },
    { id: 1, title: "t1", decription: "d1" },
    { id: 1, title: "t1", decription: "d1" },
  ]);

  return (
    <div>
      <h1>Todo List</h1>
      <div className="flex w-full flex-col items-center gap-2">
        {todo.map((el) => {
          return <TodoItem key={crypto.randomUUID()} />;
        })}
      </div>
    </div>
  );
};

export default TodoList;
