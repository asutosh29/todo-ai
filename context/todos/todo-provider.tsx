"use client";

import { useContext, useEffect, useState } from "react";

import { getTodos, syncTodos } from "@/lib/todos";
import { Todo } from "@/lib/types";

import { TodoContext } from "./todo-context";

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const saved = getTodos();
    setTodos(saved);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      syncTodos(todos);
    }
  }, [todos, isInitialized]);

  const addTodos = (newTodo: Todo): Todo => {
    setTodos((prev) => [newTodo, ...prev]);
    return newTodo;
  };

  const updateTodos = (updatedTodo: Todo): Todo => {
    setTodos((prev) =>
      prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t))
    );
    return updatedTodo;
  };

  const deleteTodos = (todoToDelete: Todo): Todo => {
    setTodos((prev) => prev.filter((t) => t.id !== todoToDelete.id));
    return todoToDelete;
  };

  const clearTodos = () => {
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
