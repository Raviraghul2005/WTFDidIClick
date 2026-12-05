import { Redis } from "@upstash/redis";
import { isValidVisitorId } from "@/lib/visitor";

export const TOTAL_VISITORS_KEY = "wtfdidiclick:visitors:total";
export const VISITOR_KEY_PREFIX = "wtfdidiclick:visitor:";

// Slightly longer than the 1-year cookie lifetime so the Redis marker outlives the cookie.
const VISITOR_MARKER_TTL_SECONDS = 60 * 60 * 24 * 370;

const REGISTER_VISITOR_LUA = `
local created = redis.call("SET", KEYS[1], "1", "EX", tonumber(ARGV[1]), "NX")
if created then
  local total = redis.call("INCR", KEYS[2])
  return { total, 1 }
end
local total = redis.call("GET", KEYS[2])
if not total then
  return { 0, 0 }
end
return { tonumber(total), 0 }
`;

interface CachedClient {
  url: string;
  token: string;
  client: Redis;
}

let cached: CachedClient | null = null;

function cleanEnvValue(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed.replace(/^["']|["']$/g, "");
}

function resolveRedisCredentials(): { url: string; token: string } | null {
  const exactPairs: Array<[string | undefined, string | undefined]> = [
    [
      process.env.UPSTASH_REDIS_REST_URL,
      process.env.UPSTASH_REDIS_REST_TOKEN,
    ],
    [process.env.KV_REST_API_URL, process.env.KV_REST_API_TOKEN],
  ];

  for (const [rawUrl, rawToken] of exactPairs) {
    const url = cleanEnvValue(rawUrl);
    const token = cleanEnvValue(rawToken);
    if (url && token) {
      return { url, token };
    }
  }

  // Support Vercel Marketplace custom prefixes (e.g., <PREFIX>_KV_REST_API_URL / <PREFIX>_UPSTASH_REDIS_REST_URL)
  const suffixPairs: Array<[RegExp, string]> = [
    [/^([A-Z0-9_]+)_UPSTASH_REDIS_REST_URL$/, "_UPSTASH_REDIS_REST_TOKEN"],
    [/^([A-Z0-9_]+)_KV_REST_API_URL$/, "_KV_REST_API_TOKEN"],
    [/^([A-Z0-9_]+)_REDIS_REST_URL$/, "_REDIS_REST_TOKEN"],
    [/^([A-Z0-9_]+)_REST_API_URL$/, "_REST_API_TOKEN"],
  ];

  const envKeys = Object.keys(process.env).sort();
  for (const [pattern, tokenSuffix] of suffixPairs) {
    for (const key of envKeys) {
      if (key.startsWith("NEXT_PUBLIC_")) continue;
      const match = key.match(pattern);
      if (!match) continue;
      const url = cleanEnvValue(process.env[key]);
      const token = cleanEnvValue(process.env[`${match[1]}${tokenSuffix}`]);
      if (url && token) {
        return { url, token };
      }
    }
  }

  return null;
}

export function isRedisConfigured(): boolean {
  return resolveRedisCredentials() !== null;
}

export function getRedisClient(): Redis | null {
  const credentials = resolveRedisCredentials();
  if (!credentials) {
    return null;
  }

  if (
    cached &&
    cached.url === credentials.url &&
    cached.token === credentials.token
  ) {
    return cached.client;
  }

  try {
    const parsedUrl = new URL(credentials.url);
    if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
      return null;
    }

    const client = new Redis({
      url: credentials.url,
      token: credentials.token,
    });

    cached = {
      url: credentials.url,
      token: credentials.token,
      client,
    };

    return client;
  } catch {
    return null;
  }
}

export function isProductionVisitCountingEnabled(): boolean {
  return process.env.VERCEL_ENV === "production";
}

function parseRedisCount(value: unknown): number | null {
  if (value === null || value === undefined) {
    return 0;
  }
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric) || numeric < 0) {
    return null;
  }
  return Math.floor(numeric);
}

export interface RegisterVisitorResult {
  count: number;
  counted: boolean;
}

export async function registerUniqueVisitor(
  visitorId: string
): Promise<RegisterVisitorResult | null> {
  if (!isValidVisitorId(visitorId)) {
    throw new Error("Invalid visitor identifier");
  }

  const redis = getRedisClient();
  if (!redis) {
    return null;
  }

  const markerKey = `${VISITOR_KEY_PREFIX}${visitorId}`;
  const rawResult = await redis.eval<[number], unknown>(
    REGISTER_VISITOR_LUA,
    [markerKey, TOTAL_VISITORS_KEY],
    [VISITOR_MARKER_TTL_SECONDS]
  );

  if (!Array.isArray(rawResult) || rawResult.length < 2) {
    const fallbackCount = parseRedisCount(rawResult);
    return fallbackCount === null
      ? null
      : { count: fallbackCount, counted: false };
  }

  const count = parseRedisCount(rawResult[0]);
  if (count === null) {
    return null;
  }

  return {
    count,
    counted: Number(rawResult[1]) === 1,
  };
}

export async function getTotalVisitors(): Promise<number | null> {
  const redis = getRedisClient();
  if (!redis) {
    return null;
  }

  const rawResult = await redis.get<number | string | null>(TOTAL_VISITORS_KEY);
  return parseRedisCount(rawResult);
}
