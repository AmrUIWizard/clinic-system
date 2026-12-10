import { createDatabase } from "@repo/db";
import { buildApp } from "../src/app.ts";
import { loadEnv } from "../src/env.ts";
import type { AppDeps } from "../src/infrastructure/deps.ts";
import { createRedis } from "../src/infrastructure/redis.ts";

/** Settings of the test environment (root .env, loaded by @repo/vitest-config). */
export const testEnv = loadEnv();

/** The header the web server sends on every API call (ADR 03). */
export const internalKey = { "x-internal-key": testEnv.internalApiKey };

/** A URL on the same host where nothing listens, to stand in for a stopped service. */
export function stopped(url: string): string {
  const u = new URL(url);
  u.port = "1";
  return u.toString();
}

/**
 * Builds the app with real connections from the test environment (docker compose up -d).
 * Pass `databaseUrl` / `redisUrl` to point one of them somewhere else.
 * Routes can still be added before the first request, e.g. a test-only route.
 */
export function testApp(urls: { databaseUrl?: string; redisUrl?: string } = {}) {
  const deps: AppDeps = {
    db: createDatabase(urls.databaseUrl ?? testEnv.databaseUrl),
    redis: createRedis(urls.redisUrl ?? testEnv.redisUrl),
  };
  deps.redis.on("error", () => {}); // expected when pointing at a stopped Redis
  const app = buildApp(deps, testEnv);
  app.addHook("onClose", async () => {
    await Promise.allSettled([deps.db.end({ timeout: 1 }), deps.redis.quit()]);
    deps.redis.disconnect();
  });
  return app;
}
