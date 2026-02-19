import { langgraphClient } from "./client";

export const createThread = async () => {
  const threadId = crypto.randomUUID();
  const thread = await langgraphClient.threads.create({
    threadId,
  });
  return thread;
};
