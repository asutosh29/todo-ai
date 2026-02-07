"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

import { Todo } from "@/lib/types";

interface TodoContextType {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  addTodos: (todo: Todo) => Todo;
  updateTodos: (todo: Todo) => Todo;
  deleteTodos: (todo: Todo) => Todo;
  clearTodos: () => void;
}

export const TodoContext = createContext<TodoContextType | undefined>(
  undefined
);
