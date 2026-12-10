import { Redis } from "ioredis";

/** Redis client (ADR 09). Reconnects on its own; a command fails after one retry instead of waiting. */
export function createRedis(url: string, options: { lazyConnect?: boolean } = {}): Redis {
  return new Redis(url, {
    connectTimeout: 2_000,
    maxRetriesPerRequest: 1,
    lazyConnect: options.lazyConnect ?? false, // true: connect on the first command
  });
}

export type { Redis };
