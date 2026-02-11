import { tool } from "@langchain/core/tools";
import z from "zod";

import { echoAction, getTodosAction } from "@/context/todos/todo-action";
import {
  clearAllTodos,
  createTodoInDb,
  deleteTodoInDb,
  getAllTodosFromDb,
  updateTodoInDb,
} from "@/database/db/todo";
import { Todo } from "@/lib/types";

const echoTool = tool(
  async () => {
    const echo = await echoAction();

    return echo;
  },
  {
    name: "echo_tool",
    description: "Get's an echo back from the server",
    verbose: true,
  }
);

const getAllTodoTool = tool(
  async () => {
    const todos = await getAllTodosFromDb();

    if (!todos || todos.length === 0) {
      return "No todos found in the database.";
    }

    return JSON.stringify(todos, null, 2);
  },
  {
    name: "get_all_todos",
    description: "Retrieves the list of all current todos from the database",
  }
);

const addTodoTool = tool(
  async ({ title, description }) => {
    const todo = { title, description } as Todo;
    const todoId = await createTodoInDb(todo);
    return `
Created the following todo in database:
---
Id: ${todoId}
Title: ${title}
Description: ${description}    
`;
  },
  {
    name: "add_todo_to_database",
    description:
      "Add a todo with specified title and description to the database returns the Id of the created todo",
    schema: z.object({
      title: z.string().describe("Title of the todo"),
      description: z.string().describe("Description of the todo"),
    }),
  }
);

const updateTodoTool = tool(
  async ({ title, description, completed }) => {
    const todoUpdates = {
      ...(title && { title }),
      ...(description && { description }),
      ...(completed !== undefined && { completed }),
    } as Todo;

    const updatedId = await updateTodoInDb(todoUpdates);

    return `Successfully updated todo with ID: ${updatedId}`;
  },
  {
    name: "update_todo",
    description:
      "Updates an existing todo in the database. Requires the ID of the todo.",
    schema: z.object({
      title: z.string().optional().describe("New title for the todo"),
      description: z
        .string()
        .optional()
        .describe("New description for the todo"),
      completed: z
        .boolean()
        .optional()
        .describe("Set the completion status (true/false)"),
    }),
  }
);

const deleteTodoTool = tool(
  async ({ id }) => {
    const todoToDelete = { id } as Todo;
    const deletedId = await deleteTodoInDb(todoToDelete);

    return `Successfully deleted todo with ID: ${deletedId}`;
  },
  {
    name: "delete_todo",
    description: "Deletes a specific todo from the database using its ID",
    schema: z.object({
      id: z.coerce.number().describe("The ID of the todo to delete"),
    }),
  }
);

const clearAllTodosTool = tool(
  async () => {
    await clearAllTodos();
    return "All todos have been successfully removed from the database.";
  },
  {
    name: "clear_all_todos",
    description:
      "Dangerously deletes ALL todos from the database. Use with caution.",
  }
);

export {
  addTodoTool,
  getAllTodoTool,
  updateTodoTool,
  clearAllTodosTool,
  deleteTodoTool,
  echoTool,
};
