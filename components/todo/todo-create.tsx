"use client";

import { useState } from "react";

import Button from "@/components/basic/button";
import { useTodoContext } from "@/context/todos/todo-provider";
import { Todo } from "@/lib/types";

const TodoCreateDialog = () => {
  const [todoTitle, setTodoTitle] = useState("Todo Title");
  const [todoDescription, setTodoDescription] = useState("Todo Description");
  const { addTodos } = useTodoContext();

  const handleCook = () => {
    console.log("Saving todo to local storage...");
    const todo: Todo = {
      id: crypto.randomUUID(),
      title: todoTitle,
      description: todoDescription,
      createdAt: new Date().toDateString(),
      isCompleted: false,
    };

    addTodos(todo);
  };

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
          defaultValue={todoDescription}
          onChange={(e) => {
            setTodoDescription(e.target.value);
          }}
        />
      </form>
      <div className="flex justify-end">
        <Button
          onClick={() => {
            handleCook();
          }}
        >
          Cook!
        </Button>
      </div>
    </div>
  );
};

export default TodoCreateDialog;
