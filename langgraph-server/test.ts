import { createTodoInDb } from "@/database/db/todo";

console.log("Adding todos...");
await createTodoInDb({
  title: "hi",
  description: "you",
});
console.log("Added todos...");
