import { NextResponse, type NextRequest } from "next/server";
import {
  getTotalVisitors,
  isProductionVisitCountingEnabled,
  registerUniqueVisitor,
} from "@/lib/redis";
import {
  NO_CACHE_HEADERS,
  VISITOR_COOKIE_NAME,
  getVisitorCookieOptions,
  isSameOriginRequest,
  isValidVisitorId,
} from "@/lib/visitor";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { count: null, counted: false },
      { status: 403, headers: NO_CACHE_HEADERS }
    );
  }

  const existingCookie = request.cookies.get(VISITOR_COOKIE_NAME)?.value;
  const hasValidCookie = isValidVisitorId(existingCookie);
  const visitorId = hasValidCookie ? existingCookie : crypto.randomUUID();
  const isProduction = isProductionVisitCountingEnabled();

  if (!isProduction) {
    let previewCount: number | null = null;
    try {
      previewCount = await getTotalVisitors();
    } catch {
      previewCount = null;
    }

    const response = NextResponse.json(
      { count: previewCount, counted: false },
      { status: 200, headers: NO_CACHE_HEADERS }
    );

    if (!hasValidCookie) {
      response.cookies.set(
        VISITOR_COOKIE_NAME,
        visitorId,
        getVisitorCookieOptions()
      );
    }

    return response;
  }

  try {
    const result = await registerUniqueVisitor(visitorId);
    const response = NextResponse.json(
      {
        count: result ? result.count : null,
        counted: result ? result.counted : false,
      },
      { status: 200, headers: NO_CACHE_HEADERS }
    );

    if (!hasValidCookie && result !== null) {
      response.cookies.set(
        VISITOR_COOKIE_NAME,
        visitorId,
        getVisitorCookieOptions()
      );
    }

    return response;
  } catch {
    console.error("[api/visit] Failed to register visitor in Redis");
    return NextResponse.json(
      { count: null, counted: false },
      { status: 200, headers: NO_CACHE_HEADERS }
    );
  }
}
