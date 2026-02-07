"use client";

import { useState } from "react";

import Button from "@/components/basic/button";

const TodoItem = () => {
  const [todoTitle, setTodoTitle] = useState("Todo Title");

  return (
    <div className="flex items-center rounded-xl border-2 px-6 py-4">
      <form action="" className="flex flex-1 flex-col">
        <input
          type="text"
          name="todo-title"
          id="todo-title"
          placeholder="Todo title"
          defaultValue={todoTitle}
          onChange={(e) => {
            setTodoTitle(e.target.value);
          }}
          className="text-4xl"
        />
        <input
          type="text"
          name="todo-description"
          id="todo-description"
          placeholder="Todo description"
        />
      </form>
      <div className="flex flex-col justify-end">
        <Button>Done!</Button>
        <Button>Edit!</Button>
      </div>
    </div>
  );
};

export default TodoItem;
