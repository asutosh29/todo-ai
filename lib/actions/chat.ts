"use server";

import { checkpointer } from "@/langgraph-server/src/agent";

export const getThreadIds = async () => {
  const threadIds = new Set<string>();
  try {
    for await (const checkpoint of checkpointer.list({})) {
      if (
        checkpoint.config &&
        checkpoint.config.configurable &&
        checkpoint.config.configurable.thread_id
      ) {
        threadIds.add(checkpoint.config.configurable.thread_id);
      }
    }
  } catch (error) {
    console.error("Error fetching thread IDs:", error);
    return [];
  }
  return Array.from(threadIds);
};
