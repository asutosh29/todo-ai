import { toBaseMessages, toUIMessageStream } from "@ai-sdk/langchain";
import { createUIMessageStreamResponse } from "ai";

import { app } from "@/langgraph-server/src/agent";
import { langgraphClient } from "@/lib/langgraph-client/client";

// export async function POST(req: Request) {
//   const { messages }: { messages: UIMessage[] } = await req.json();
//   const result = streamText({
//     model: groq("llama-3.1-8b-instant"),
//     messages: await convertToModelMessages(messages),
//   });

//   return result.toUIMessageStreamResponse();
// }

// // 5. Vercel AI SDK Handler
export async function POST(req: Request) {
  const { messages, threadId } = await req.json();
  console.log("===THREADID===", threadId);

  // Convert messages
  const langchainMessages = await toBaseMessages(messages);

  // Stream from graph
  const stream = await app.stream(
    { messages: langchainMessages },
    {
      streamMode: ["values", "messages"],
      configurable: {
        thread_id: threadId,
      },
    }
  );

  // Return UI stream response
  return createUIMessageStreamResponse({
    stream: toUIMessageStream(stream),
  });
}

// // 1. Create a passthrough generator to log the chunks
// async function* logStreamData(stream: AsyncIterable<any>) {
//   for await (const chunk of stream) {
//     // Log the chunk (using JSON.stringify for deep object visibility)
//     console.log("=== STREAM CHUNK ===");
//     console.log(JSON.stringify(chunk, null, 2));

//     // Pass the chunk down the pipeline
//     yield chunk;
//   }
// }

// function logStreamDataNew<T>(stream: ReadableStream<T>): ReadableStream<T> {
//   const loggerTransform = new TransformStream<T, T>({
//     transform(chunk, controller) {
//       // Log the chunk as it passes through
//       console.log("=== UI MESSAGE CHUNK ===");
//       console.log(JSON.stringify(chunk, null, 2));

//       // Pass the chunk down the pipeline unmodified
//       controller.enqueue(chunk);
//     },
//   });

//   // Pipe the original stream through our logger
//   return stream.pipeThrough(loggerTransform);
// }

// export async function POST(req: Request) {
//   const { messages } = await req.json();

//   // Convert messages
//   const langchainMessages = await toBaseMessages(messages);

//   // Stream from graph
//   const stream = await app.stream(
//     { messages: langchainMessages },
//     { streamMode: ["values", "messages"] }
//   );

//   // 2. Wrap your stream with the logger
//   const loggedStream = logStreamData(stream);

//   // 3. Pass the logged stream into your UI response formatter
//   return createUIMessageStreamResponse({
//     stream: toUIMessageStream(loggedStream),
//   });
// }

// async function* unwrapLangGraphStream(stream: AsyncIterable<any>) {
//   for await (const chunk of stream) {
//     console.log(chunk.event, "EVENT");
//     console.log("=== STREAM CHUNK ===");
//     console.log(JSON.stringify(chunk, null, 2));
//     // Local app.stream() with multiple modes yields arrays: [event, data]
//     // Let's safely extract the event name and the payload data
//     const isLocalStream =
//       Array.isArray(chunk) && chunk.length >= 2 && typeof chunk[0] === "string";

//     const event = isLocalStream ? chunk[0] : chunk?.event;
//     const data = isLocalStream ? chunk[1] : chunk?.data;

//     // Skip empty chunks
//     if (!event || !data) continue;

//     if (event === "messages") {
//       // In local "messages" mode, data is usually a tuple: [MessageChunk, Metadata]
//       // We only want to yield the actual message chunk so the UI can stream it token-by-token.
//       const messageChunk = Array.isArray(data) ? data[0] : data;
//       yield messageChunk;
//     } else if (event === "error") {
//       console.error("LangGraph stream error:", data);
//       throw new Error(data?.message || "Stream encountered an error");
//     }

//     // We intentionally ignore the "values" event here because yielding the
//     // entire chat history state object repeatedly breaks UI text streaming.
//   }
// }
// export async function POST(req: Request) {
//   const body = await req.json();
//   const { messages } = body;

//   const normalizedMessages = (body.messages || []).map((msg: any) => ({
//     ...msg,
//     // Provide a fallback ID if missing
//     id: msg.id ?? crypto.randomUUID(),
//     // Polyfill the 'parts' array if it doesn't exist
//     parts: msg.parts ?? [{ type: "text", text: msg.content }],
//   }));
//   console.log(messages, "== MESSAGES ===");
//   const threadId: string = body.threadId;

//   console.log(threadId, " ===== thread id =====");

//   // Convert messages
//   const langchainMessages = await toBaseMessages(normalizedMessages);
//   const stream = langgraphClient.runs.stream(threadId, "agent", {
//     input: {
//       messages: langchainMessages,
//     },
//     streamMode: ["values", "messages"],
//   });
//   const uiMessageStream = toUIMessageStream(unwrapLangGraphStream(stream));

//   return createUIMessageStreamResponse({
//     stream: uiMessageStream,
//   });
// }
