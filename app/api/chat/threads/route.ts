import { NextResponse } from "next/server";

import { langgraphClient } from "@/lib/langgraph-client/client";

export async function GET(req: Request) {
  const data = await langgraphClient.threads.search();

  const threads: string[] = [];
  data.forEach((thread) => {
    threads.push(thread.thread_id);
  });

  return NextResponse.json(threads, {
    status: 200,
  });
}
