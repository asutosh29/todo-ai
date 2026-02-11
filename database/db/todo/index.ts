import { eq } from "drizzle-orm";

import { db } from "@/database/setup";
import { Todo } from "@/lib/types";

import { todosTable } from "../schema/todo";

async function createTodoInDb(todo: Todo) {
  try {
    const { id, ...tempTodo } = todo;
    const result = await db
      .insert(todosTable)
      .values(tempTodo)
      .returning({ todoId: todosTable.id });

    return result[0].todoId;
  } catch (err) {
    throw new Error(`DB error :${err}`);
  }
}

async function updateTodoInDb(todo: Todo) {
  if (!todo.id) {
    throw new Error("Cannot update todo without a valid ID");
  }
  try {
    const { id, ...tempTodo } = todo;
    const result = await db
      .update(todosTable)
      .set(tempTodo)
      .where(eq(todosTable.id, todo.id))
      .returning({ deletedId: todosTable.id });
    return result[0].deletedId;
  } catch (err) {
    throw new Error(`DB error :${err}`);
  }
}

async function deleteTodoInDb(todo: Todo) {
  if (!todo.id) {
    throw new Error("Cannot delete todo without a valid ID");
  }
  try {
    const { id, ...tempTodo } = todo;
    const result = await db
      .delete(todosTable)
      .where(eq(todosTable.id, todo.id))
      .returning({ deletedId: todosTable.id });
    return result[0].deletedId;
  } catch (err) {
    throw new Error(`DB error :${err}`);
  }
}

async function getAllTodosFromDb() {
  try {
    const result = (await db.query.todosTable.findMany()) as Todo[];
    return result;
  } catch (err) {
    throw new Error(`DB error :${err}`);
  }
}

async function clearAllTodos() {
  try {
    await db.delete(todosTable);
  } catch (err) {
    throw new Error(`DB error :${err}`);
  }
}

export {
  createTodoInDb,
  updateTodoInDb,
  deleteTodoInDb,
  getAllTodosFromDb,
  clearAllTodos,
};
