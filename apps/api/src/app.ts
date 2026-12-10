import { helloResponse } from "@repo/sdk";
import Fastify, { type FastifyInstance, type FastifyServerOptions } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { registerErrorHandler } from "./common/errors/index.ts";
import { registerContract, registerInternalKey, withProblems } from "./common/http/index.ts";
import type { Env } from "./env.ts";
import type { AppDeps } from "./infrastructure/deps.ts";
import { healthModule } from "./modules/health/index.ts";

export type AppConfig = Pick<Env, "internalApiKey">;

/** Routes under `/v1` (Technical Design §6.1). Each module adds its routes here. */
function v1(app: FastifyInstance, _deps: AppDeps) {
  // Walking-skeleton endpoint: proves web → API works end to end. Replaced by real modules later.
  app.withTypeProvider<ZodTypeProvider>().get(
    "/hello",
    {
      schema: {
        operationId: "getHello",
        tags: ["skeleton"],
        response: withProblems({ 200: helloResponse }),
      },
    },
    async () => ({ message: "Hello from the clinic API" }),
  );
}

/**
 * Builds the Fastify app without starting it, so tests can use `app.inject()`.
 * Connections are passed in, so tests can point them at a stopped service.
 */
export function buildApp(deps: AppDeps, config: AppConfig, options: FastifyServerOptions = {}) {
  const app = Fastify(options);

  registerContract(app);
  registerErrorHandler(app);
  registerInternalKey(app, config.internalApiKey);

  // Registered as plugins, so the OpenAPI plugin above sees every route.
  app.register(async (root) => healthModule(root, deps));
  app.register(async (api) => v1(api, deps), { prefix: "/v1" });

  return app;
}
