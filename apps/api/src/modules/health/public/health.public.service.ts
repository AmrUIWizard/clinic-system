import type { HealthResponse, HealthState } from "@repo/sdk";
import type { FastifyBaseLogger } from "fastify";
import type { AppDeps } from "../../../infrastructure/deps.ts";
import { CHECK_TIMEOUT_MS } from "../health.constants.ts";

async function check(
  name: string,
  log: FastifyBaseLogger,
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
    log.warn({ err: error }, `health check failed: ${name}`);
    return "error";
  }
}

/** Checks the database and Redis at the same time. */
export async function checkHealth(deps: AppDeps, log: FastifyBaseLogger): Promise<HealthResponse> {
  const [database, redis] = await Promise.all([
    check("database", log, () => deps.db`select 1`),
    check("redis", log, () => deps.redis.ping()),
  ]);
  const status: HealthState = database === "ok" && redis === "ok" ? "ok" : "error";
  return { status, database, redis };
}
