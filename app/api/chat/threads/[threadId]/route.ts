import { NextRequest, NextResponse } from "next/server";

import { langgraphClient } from "@/lib/langgraph-client/client";

export async function GET(
  req: NextRequest,
  { params }: { params: { threadId: string } }
) {
  const threadId = (await params).threadId;
  try {
    const data = await langgraphClient.threads.get(threadId);

    return NextResponse.json(data, {
      status: 200,
    });
  } catch (error) {
    throw new Error(`Langgraph error: ${error}`);
  }
}
