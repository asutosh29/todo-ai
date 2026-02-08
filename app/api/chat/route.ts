import { google } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { toBaseMessages, toUIMessageStream } from "@ai-sdk/langchain";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  UIMessage,
} from "ai";

import { app } from "@/langgraph-server/src/agent";

const groq = createGroq();

// export async function POST(req: Request) {
//   const { messages }: { messages: UIMessage[] } = await req.json();
//   const result = streamText({
//     model: groq("llama-3.1-8b-instant"),
//     messages: await convertToModelMessages(messages),
//   });

//   return result.toUIMessageStreamResponse();
// }

// 5. Vercel AI SDK Handler
export async function POST(req: Request) {
  const { messages } = await req.json();

  // Convert messages
  const langchainMessages = await toBaseMessages(messages);

  // Stream from graph
  const stream = await app.stream(
    { messages: langchainMessages },
    { streamMode: ["values", "messages"] }
  );

  // Return UI stream response
  return createUIMessageStreamResponse({
    stream: toUIMessageStream(stream),
  });
}
