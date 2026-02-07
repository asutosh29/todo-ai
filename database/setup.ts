import { configDotenv } from "dotenv";
import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

import { todosTable } from "./db/schema/todo";

configDotenv();

// You can specify any property from the node-postgres connection options
export const db = drizzle({
  connection: {
    connectionString: process.env.DATABASE_URL!,
  },
  logger: true,
  schema: { todosTable },
});

async function main() {
  const todo: typeof todosTable.$inferInsert = {
    title: "demo title",
    description: "demo description",
    createdAt: new Date(),
    isCompleted: false,
  };

  await db.insert(todosTable).values(todo);
}

main();
