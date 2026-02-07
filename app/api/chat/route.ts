import { google } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { convertToModelMessages, streamText, UIMessage } from "ai";

const groq = createGroq();

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  const result = streamText({
    model: groq("llama-3.1-8b-instant"),
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
