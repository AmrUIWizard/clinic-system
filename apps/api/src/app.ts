import type { HelloResponse } from "@repo/sdk";
import Fastify, { type FastifyServerOptions } from "fastify";
import type { AppDeps } from "./infrastructure/deps.ts";
import { healthModule } from "./modules/health/index.ts";

/**
 * Builds the Fastify app without starting it, so tests can use `app.inject()`.
 * Connections are passed in, so tests can point them at a stopped service.
 */
export function buildApp(deps: AppDeps, options: FastifyServerOptions = {}) {
  const app = Fastify(options);

  healthModule(app, deps);

  // Walking-skeleton endpoint: proves web → API works end to end. Replaced by real modules later.
  app.get("/hello", async (): Promise<HelloResponse> => ({ message: "Hello from the clinic API" }));

  return app;
}
