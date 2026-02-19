import { NextResponse } from "next/server";

import { langgraphClient } from "@/lib/langgraph-client/client";

export async function POST(request: Request) {
  const uuid = crypto.randomUUID();
  const thread = await langgraphClient.threads.create({ threadId: uuid });

  return NextResponse.json(thread, { status: 201 });
}
