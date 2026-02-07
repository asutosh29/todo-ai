import { Todo } from "../types";

const TODO_KEY = "todos";

export const getTodos = () => {
  const localTodos: Todo[] = JSON.parse(localStorage.getItem(TODO_KEY) || "[]");
  return localTodos;
};

export const syncTodos = (todos: Todo[]) => {
  localStorage.setItem(TODO_KEY, JSON.stringify(todos));
};
