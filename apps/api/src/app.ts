import type { HelloResponse } from "@repo/sdk";
import Fastify, { type FastifyServerOptions } from "fastify";
import type { Database } from "./platform/db.ts";
import { registerHealth } from "./platform/health.ts";
import type { Redis } from "./platform/redis.ts";

export type AppDeps = {
  db: Database;
  redis: Redis;
};

/**
 * Builds the Fastify app without starting it, so tests can use `app.inject()`.
 * Connections are passed in, so tests can point them at a stopped service.
 */
export function buildApp(deps: AppDeps, options: FastifyServerOptions = {}) {
  const app = Fastify(options);

  registerHealth(app, deps);

  // Walking-skeleton endpoint: proves web → API works end to end. Replaced by real modules later.
  app.get("/hello", async (): Promise<HelloResponse> => ({ message: "Hello from the clinic API" }));

  return app;
}
