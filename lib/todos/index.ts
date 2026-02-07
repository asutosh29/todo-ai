import { Todo } from "../types";

const TODO_KEY = "todos";

export const getTodos = () => {
  const localTodos: Todo[] = JSON.parse(localStorage.getItem(TODO_KEY) || "[]");
  return localTodos;
};

export const setTodos = (todos: Todo[]) => {
  localStorage.setItem(TODO_KEY, JSON.stringify(todos));
};

export const clearTodos = () => {
  localStorage.setItem(TODO_KEY, JSON.stringify([]));
};

export const addTodo = (todo: Todo) => {
  const localTodos = getTodos();
  const newTodos = [...localTodos, todo];
  setTodos(newTodos);
};

export const toggleTodo = (todo: Todo) => {
  const localTodos = getTodos();
  let newTodo: Todo = todo;
  const newTodos: Todo[] = localTodos.map((todoOld) => {
    if (todoOld.id == todo.id) {
      todo.isCompleted = !todo.isCompleted;
      newTodo = todo;
    }
    return todo;
  });
  setTodos(newTodos);
  return newTodo;
};
