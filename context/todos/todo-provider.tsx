"use client";

import { useContext, useEffect, useState } from "react";

import { Toolbar } from "radix-ui";

import { syncTodos } from "@/lib/todos";
import { Todo } from "@/lib/types";

import {
  addTodosAction,
  clearTodosAction,
  deleteTodosAction,
  getTodosAction,
  updateTodosAction,
} from "./todo-action";
import { TodoContext } from "./todo-context";

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const fetchAllTodos = async () => {
      const saved = await getTodosAction();
      setTodos(saved);
    };

    const saved = fetchAllTodos();
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      syncTodos(todos);
    }
  }, [todos, isInitialized]);

  const addTodos = async (newTodo: Todo) => {
    const todoId = await addTodosAction(newTodo);
    newTodo.id = todoId;
    setTodos((prev) => [newTodo, ...prev]);
    return new Promise<Todo>((resolve, reject) => {
      resolve(newTodo);
    });
  };

  const updateTodos = async (updatedTodo: Todo) => {
    await updateTodosAction(updatedTodo);
    setTodos((prev) =>
      prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t))
    );
    return new Promise<Todo>((resolve, reject) => {
      resolve(updatedTodo);
    });
  };

  const deleteTodos = async (todoToDelete: Todo) => {
    await deleteTodosAction(todoToDelete);
    setTodos((prev) => prev.filter((t) => t.id !== todoToDelete.id));
    return new Promise<Todo>((resolve, reject) => {
      resolve(todoToDelete);
    });
  };

  const clearTodos = async () => {
    clearTodosAction();
    setTodos([]);
  };
  return (
    <TodoContext.Provider
      value={{
        todos: todos,
        setTodos,
        addTodos,
        updateTodos,
        deleteTodos,
        clearTodos,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodoContext must be used within a TodoProvider");
  }
  return context;
};
