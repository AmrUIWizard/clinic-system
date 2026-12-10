import type { HealthResponse, HealthState } from "@repo/sdk";
import type { FastifyInstance } from "fastify";
import type { Database } from "./db.ts";
import type { Redis } from "./redis.ts";

const CHECK_TIMEOUT_MS = 2_000;

async function check(
  name: string,
  app: FastifyInstance,
  probe: () => Promise<unknown>,
): Promise<HealthState> {
  try {
    await Promise.race([
      probe(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("timed out")), CHECK_TIMEOUT_MS).unref(),
      ),
    ]);
    return "ok";
  } catch (error) {
    // Details go to the log only; the public response just names the part that is down.
    app.log.warn({ err: error }, `health check failed: ${name}`);
    return "error";
  }
}

/** `GET /health`: used by local set-up checks and the uptime monitor (Technical Design §7.5). */
export function registerHealth(app: FastifyInstance, deps: { db: Database; redis: Redis }) {
  app.get("/health", async (_request, reply): Promise<HealthResponse> => {
    const [database, redis] = await Promise.all([
      check("database", app, () => deps.db`select 1`),
      check("redis", app, () => deps.redis.ping()),
    ]);
    const status: HealthState = database === "ok" && redis === "ok" ? "ok" : "error";
    reply.code(status === "ok" ? 200 : 503);
    return { status, database, redis };
  });
}
