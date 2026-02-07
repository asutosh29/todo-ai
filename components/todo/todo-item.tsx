"use client";

import { useState } from "react";

import Button from "@/components/basic/button";
import { useTodoContext } from "@/context/todos/todo-provider";
import { Todo } from "@/lib/types";

const TodoItem = ({ todo }: { todo: Todo }) => {
  const [todoTitle, setTodoTitle] = useState(todo.title);
  const [todoDescription, setTodoDescription] = useState(todo.description);
  const [isEditting, setIsEditting] = useState<boolean>(false);

  const { updateTodos, deleteTodos } = useTodoContext();

  const handleDone = (todo: Todo) => {
    updateTodos({ ...todo, isCompleted: !todo.isCompleted });
  };

  const handleUpdate = (todo: Todo) => {
    updateTodos({ ...todo, title: todoTitle, description: todoDescription });
  };
  const handleDelete = (todo: Todo) => {
    deleteTodos({ ...todo, title: todoTitle, description: todoDescription });
  };

  return (
    <div className="flex w-full items-center justify-between rounded-xl border-2 px-6 py-4">
      <div className="flex-6">
        {isEditting ? (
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
              className="w-full text-xl"
            />
            <textarea
              name="todo-description"
              id="todo-description"
              rows={5}
              cols={30}
              placeholder="Todo description"
              defaultValue={todoDescription}
              onChange={(e) => {
                setTodoDescription(e.target.value);
              }}
              className="w-full"
            />
          </form>
        ) : (
          <div className="flex flex-col">
            <h1 className="text-xl">{todoTitle}</h1>
            <textarea
              name="todo-description"
              id="todo-description"
              rows={5}
              cols={30}
              placeholder="Todo description"
              defaultValue={todoDescription}
              onChange={(e) => {
                setTodoDescription(e.target.value);
              }}
              className="w-full"
              readOnly={true}
            />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2">
        <p>{todo.isCompleted ? "complete" : "incomplete"}</p>
        <Button
          onClick={() => {
            handleDone(todo);
          }}
        >
          Done!
        </Button>
        <Button
          onClick={() => {
            handleDelete(todo);
          }}
        >
          Delete
        </Button>
        {isEditting ? (
          <Button
            onClick={() => {
              setIsEditting(!isEditting);
              handleUpdate(todo);
            }}
          >
            Update
          </Button>
        ) : (
          <Button
            onClick={() => {
              setIsEditting(!isEditting);
            }}
          >
            Edit
          </Button>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
