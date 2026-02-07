import { configDotenv } from "dotenv";
import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

import { todosTable } from "./db/schema";

configDotenv();

// You can specify any property from the node-postgres connection options
const db = drizzle({
  connection: {
    connectionString: process.env.DATABASE_URL!,
  },
});

async function main() {
  const todo: typeof todosTable.$inferInsert = {
    title: "demo title",
    description: "demo description",
    createdAt: new Date().toISOString(),
  };

  await db.insert(todosTable).values(todo);
}

main();
