import { tool } from "@langchain/core/tools";
import { ChatGroq } from "@langchain/groq";
import {
  Annotation,
  MemorySaver,
  MessagesAnnotation,
  START,
  StateGraph,
} from "@langchain/langgraph";
import { SqliteSaver } from "@langchain/langgraph-checkpoint-sqlite";
import { ToolNode, toolsCondition } from "@langchain/langgraph/prebuilt";
import Database from "better-sqlite3";
import { z } from "zod";

import * as todoTools from "./tools/todos/todo";

// --- Tools ---

const weatherTool = tool(
  async ({ city }) => {
    const mockTemps: Record<string, string> = {
      "new york": "15°C, Cloudy",
      london: "10°C, Rainy",
      "san francisco": "18°C, Sunny",
      tokyo: "22°C, Clear skies",
    };
    const key = city.toLowerCase();
    const weather = mockTemps[key] || "20°C, Partly Cloudy";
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

const tools = [weatherTool, ...Object.values(todoTools)];
const toolNode = new ToolNode(tools);

// --- Model ---

const model = new ChatGroq({
  model: "moonshotai/kimi-k2-instruct-0905",
  temperature: 0,
}).bindTools(tools);

// --- Graph Definition ---
const AgentState = Annotation.Root({
  ...MessagesAnnotation.spec,

  // Your custom fields
  currentStep: Annotation<string>,

  // Your custom reducer logic
  allSteps: Annotation<string[]>({
    reducer: (current, update) => current.concat(update),
    default: () => [],
  }),
});

type State = typeof AgentState.State;
type Update = typeof AgentState.Update;

async function agentNode(state: typeof AgentState.State) {
  const { messages } = state;
  const result = await model.invoke(messages);

  return {
    messages: [result],
    // Example of updating your custom fields
    currentStep: "agent_finished",
    allSteps: ["agent_step_complete"],
  };
}

// 2. Initialize the SQLite database connection
// This creates a 'checkpointer.db' file in the root of your project
const db = new Database("checkpointer.db");

// 3. Initialize the SqliteSaver
export const checkpointer = new SqliteSaver(db);

// 4. IMPORTANT: Ensure the checkpointer tables are created
// This is idempotent, meaning it only creates tables if they don't already exist
const workflow = new StateGraph(AgentState)
  .addNode("agent", agentNode)
  .addNode("tools", toolNode)
  .addEdge(START, "agent")
  .addConditionalEdges("agent", toolsCondition)
  .addEdge("tools", "agent");

// 3. Pass checkpointer to compile
export const app = workflow.compile({
  checkpointer,
});
