import { NextRequest } from "next/server";

import { tool } from "@langchain/core/tools";
import { ChatGroq } from "@langchain/groq";
import {
  END,
  MessagesAnnotation,
  START,
  StateGraph,
} from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { z } from "zod";

// 1. Define a Mock Weather Tool
const weatherTool = tool(
  async ({ city }) => {
    // MOCK RESPONSE: Simulating an API call
    const mockTemps: Record<string, string> = {
      "new york": "15°C, Cloudy",
      london: "10°C, Rainy",
      "san francisco": "18°C, Sunny",
      tokyo: "22°C, Clear skies",
    };
    const key = city.toLowerCase();
    const weather = mockTemps[key] || "20°C, Partly Cloudy (Generic Mock)";

    return `The current weather in ${city} is ${weather}.`;
  },
  {
    name: "get_current_weather",
    description: "Get the current weather for a specific city",
    schema: z.object({
      city: z.string().describe("The city to get weather for"),
    }),
  }
);

// 2. Setup the Tools and Model
const tools = [weatherTool];
const toolNode = new ToolNode(tools);

const model = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
  // other params...
}).bindTools(tools);

// 3. Define the Graph Logic
// Logic: If the LLM returns a tool call, go to "tools". Otherwise, "END".
function shouldContinue(state: typeof MessagesAnnotation.State) {
  const { messages } = state;
  const lastMessage = messages[messages.length - 1];

  if (
    "tool_calls" in lastMessage &&
    Array.isArray(lastMessage.tool_calls) &&
    lastMessage.tool_calls.length > 0
  ) {
    return "tools";
  }
  return END;
}

// Logic: Call the model
async function callModel(state: typeof MessagesAnnotation.State) {
  const response = await model.invoke(state.messages);
  return { messages: [response] };
}

// 4. Build the Graph
const workflow = new StateGraph(MessagesAnnotation)
  .addNode("agent", callModel)
  .addNode("tools", toolNode)
  .addEdge(START, "agent")
  .addConditionalEdges("agent", shouldContinue, ["tools", END])
  .addEdge("tools", "agent");

export const app = workflow.compile();

// // 5. Vercel AI SDK Handler
// export async function POST(req: NextRequest) {
//   const { messages } = await req.json();

//   // Stream the graph events
//   const stream = await app.streamEvents(
//     { messages },
//     { version: "v2" }
//   );

//   // Use the Adapter to convert the LangChain stream to an AI SDK stream
//   return LangChainAdapter.toDataStreamResponse(stream);
// }
