import type { HelloResponse } from "@repo/sdk";
import Fastify, { type FastifyServerOptions } from "fastify";

/** Builds the Fastify app without starting it, so tests can use `app.inject()`. */
export function buildApp(options: FastifyServerOptions = {}) {
  const app = Fastify(options);

  // Walking-skeleton endpoint: proves web → API works end to end. Replaced by real modules later.
  app.get("/hello", async (): Promise<HelloResponse> => ({ message: "Hello from the clinic API" }));

  return app;
}
