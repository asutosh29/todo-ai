"use server";

import { todosTable } from "@/database/db/schema/todo";
import {
  clearAllTodos,
  createTodoInDb,
  deleteTodoInDb,
  getAllTodosFromDb,
  updateTodoInDb,
} from "@/database/db/todo";
import { Todo } from "@/lib/types";

type NewTodo = typeof todosTable.$inferInsert;
export const echoAction = async () => {
  return "Hi there!";
};

export const getTodosAction = async () => {
  try {
    const todos = await getAllTodosFromDb();
    return todos;
  } catch (err) {
    throw new Error(`Action Error: ${err}`);
  }
};

export const addTodosAction = async (todo: Todo) => {
  try {
    const todoId = await createTodoInDb(todo);
    return todoId;
  } catch (err) {
    throw new Error(`Action Error: ${err}`);
  }
};

export const updateTodosAction = async (todo: Todo) => {
  try {
    const updatedId = await updateTodoInDb(todo);
    return updatedId;
  } catch (err) {
    throw new Error(`DB Error: ${err}`);
  }
};

export const deleteTodosAction = async (todo: Todo) => {
  try {
    const deletedId = await deleteTodoInDb(todo);
    return deletedId;
  } catch (err) {
    throw new Error(`DB Error: ${err}`);
  }
};

export const clearTodosAction = async () => {
  try {
    await clearAllTodos();
  } catch (err) {
    throw new Error(`DB Error: ${err}`);
  }
};
