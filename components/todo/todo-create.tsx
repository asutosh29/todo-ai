"use client";

import { useState } from "react";

import Button from "@/components/basic/button";

const TodoCreateDialog = () => {
  const [todoTitle, setTodoTitle] = useState("Todo Title");

  return (
    <div className="w-3/4 rounded-xl border-2 px-6 py-4">
      <form action="" className="flex flex-col">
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
      <div className="flex justify-end">
        <Button>Cook!</Button>
      </div>
    </div>
  );
};

export default TodoCreateDialog;
