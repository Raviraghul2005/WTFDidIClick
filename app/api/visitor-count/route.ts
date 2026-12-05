import { NextResponse, type NextRequest } from "next/server";
import { connection } from "next/server";
import { getTotalVisitors } from "@/lib/redis";
import { NO_CACHE_HEADERS, isSameOriginRequest } from "@/lib/visitor";

export async function GET(request: NextRequest) {
  await connection();

  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { count: null, counted: false },
      { status: 403, headers: NO_CACHE_HEADERS }
    );
  }

  try {
    const count = await getTotalVisitors();
    return NextResponse.json(
      { count, counted: false },
      { status: 200, headers: NO_CACHE_HEADERS }
    );
  } catch {
    console.error("[api/visitor-count] Failed to fetch visitor count from Redis");
    return NextResponse.json(
      { count: null, counted: false },
      { status: 200, headers: NO_CACHE_HEADERS }
    );
  }
}
