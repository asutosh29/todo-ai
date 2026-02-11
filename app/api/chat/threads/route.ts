import { checkpointer } from "@/langgraph-server/src/agent";

export async function GET(req: Request) {
  // Use the checkpointer to list all threads
  const allThreads = await checkpointer.list({});

  const threadIdSet = new Set<string>();
  for await (const checkpoint of allThreads) {
    console.log("Data: ", checkpoint);
    const threadId = checkpoint.config.configurable?.thread_id;
    if (threadId) {
      threadIdSet.add(threadId);
    }
  }

  // Format and return the thread IDs to your frontend
  const threadIds = Array.from(threadIdSet);
  return new Response(JSON.stringify(threadIds), { status: 200 });
}
