"use server";

import { UIMessage as AIMessage } from "ai";

import { app, checkpointer } from "@/langgraph-server/src/agent";

// Adjust import path

export async function getThreadHistory(threadId: string): Promise<AIMessage[]> {
  // 1. Read directly from the checkpointer via app.getState
  const data = await checkpointer.get({
    configurable: { thread_id: "36ec98d5-98b8-4c3b-a16b-79b95571e9de" },
  });

  console.log("CKPTR: ", data);

  const state = await app.getState({ configurable: { thread_id: threadId } });
  console.log("===STATE===", state);

  const langGraphMessages = state.values?.messages || [];

  // 2. Map LangChain messages to Vercel AI SDK format
  const formattedMessages: AIMessage[] = langGraphMessages.map((msg: any) => {
    const role =
      msg._getType() === "human"
        ? "user"
        : msg._getType() === "ai"
          ? "assistant"
          : msg._getType() === "tool"
            ? "tool"
            : "system";

    const parts = [];

    // Handle text content
    if (msg.content) {
      parts.push({ type: "text", text: msg.content });
    }

    // Handle tool calls (if this AI message invoked tools)
    if (msg.tool_calls && msg.tool_calls.length > 0) {
      msg.tool_calls.forEach((tc: any) => {
        parts.push({
          type: "dynamic-tool",
          toolCallId: tc.id,
          toolName: tc.name,
          input: tc.args,
          // Since it's from history, it's completed
          state: "result",
        });
      });
    }

    return {
      id: msg.id || crypto.randomUUID(),
      role,
      content: msg.content || "",
      parts: parts.length > 0 ? parts : [{ type: "text", text: msg.content }],
    };
  });

  return formattedMessages;
}
