import type { HealthResponse } from "@repo/sdk";
import type { FastifyInstance } from "fastify";
import type { AppDeps } from "../../../infrastructure/deps.ts";
import { checkHealth } from "./health.public.service.ts";

/** `GET /health`: used by local set-up checks and the uptime monitor (Technical Design §7.5). */
export function registerHealthPublicRoutes(app: FastifyInstance, deps: AppDeps) {
  app.get("/health", async (request, reply): Promise<HealthResponse> => {
    const health = await checkHealth(deps, request.log);
    reply.code(health.status === "ok" ? 200 : 503);
    return health;
  });
}
