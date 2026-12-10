import type { Database } from "@repo/db";
import type { Redis } from "./redis.ts";

/** Connections the app needs. Passed in, so tests can point one at a stopped service. */
export type AppDeps = {
  db: Database;
  redis: Redis;
};
