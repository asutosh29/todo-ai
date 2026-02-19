import { Client } from "@langchain/langgraph-sdk";

export const langgraphClient = new Client({
  apiUrl: "http://localhost:2024",
});
