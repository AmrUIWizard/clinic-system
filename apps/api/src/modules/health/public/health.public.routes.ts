import { healthResponse } from "@repo/sdk";
import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { withProblems } from "../../../common/http/index.ts";
import type { AppDeps } from "../../../infrastructure/deps.ts";
import { checkHealth } from "./health.public.service.ts";

/** `GET /health`: used by local set-up checks and the uptime monitor (Technical Design §7.5). */
export function registerHealthPublicRoutes(app: FastifyInstance, deps: AppDeps) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/health",
    {
      schema: {
        operationId: "getHealth",
        tags: ["health"],
        security: [], // no X-Internal-Key: the uptime monitor calls it (ADR 03)
        response: withProblems({ 200: healthResponse, 503: healthResponse }),
      },
    },
    async (request, reply) => {
      const health = await checkHealth(deps, request.log);
      return reply.code(health.status === "ok" ? 200 : 503).send(health);
    },
  );
}
