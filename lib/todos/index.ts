import { Todo } from "../types";

const TODO_KEY = "todos";

export const syncTodos = (todos: Todo[]) => {
  localStorage.setItem(TODO_KEY, JSON.stringify(todos));
};
