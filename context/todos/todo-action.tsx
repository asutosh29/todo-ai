"use server";

import { eq } from "drizzle-orm";

import { todosTable } from "@/database/db/schema/todo";
import { db } from "@/database/setup";
import { Todo } from "@/lib/types";

/*
addTodos: (todo: Todo) => Todo;
updateTodos: (todo: Todo) => Todo;
deleteTodos: (todo: Todo) => Todo;
clearTodos: () => void;
*/

type NewTodo = typeof todosTable.$inferInsert;
export const getTodosAction = async () => {
  const result = await db.query.todosTable.findMany();
  return result;
};

export const addTodosAction = async (todo: Todo) => {
  const { id, ...tempTodo } = todo;
  const result = await db
    .insert(todosTable)
    .values(tempTodo)
    .returning({ todoId: todosTable.id });

  return result[0].todoId;
};

export const updateTodosAction = async (todo: Todo) => {
  if (!todo.id) {
    throw new Error("Cannot update todo without a valid ID");
  }
  const { id, ...tempTodo } = todo;
  const result = await db
    .update(todosTable)
    .set(tempTodo)
    .where(eq(todosTable.id, todo.id))
    .returning({ deletedId: todosTable.id });
  return result[0].deletedId;
};

export const deleteTodosAction = async (todo: Todo) => {
  if (!todo.id) {
    throw new Error("Cannot delete todo without a valid ID");
  }
  const { id, ...tempTodo } = todo;
  const result = await db
    .delete(todosTable)
    .where(eq(todosTable.id, todo.id))
    .returning({ deletedId: todosTable.id });

  return result[0].deletedId;
};

export const clearTodosAction = async () => {
  await db.delete(todosTable);
};
