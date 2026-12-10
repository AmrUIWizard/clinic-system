import type { FastifyInstance } from "fastify";
import type { AppDeps } from "../../infrastructure/deps.ts";
import { registerHealthPublicRoutes } from "./public/health.public.routes.ts";

/** Registers every route of the Health module. */
export function healthModule(app: FastifyInstance, deps: AppDeps) {
  registerHealthPublicRoutes(app, deps);
}
