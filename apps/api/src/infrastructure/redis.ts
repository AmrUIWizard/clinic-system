import { Redis } from "ioredis";

/** Redis client (ADR 09). Reconnects on its own; a command fails after one retry instead of waiting. */
export function createRedis(url: string): Redis {
  return new Redis(url, {
    connectTimeout: 2_000,
    maxRetriesPerRequest: 1,
  });
}

export type { Redis };
