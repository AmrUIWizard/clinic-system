import { type AppDeps, buildApp } from "../src/app.ts";
import { createDatabase } from "../src/platform/db.ts";
import { createRedis } from "../src/platform/redis.ts";

/** A URL on the same host where nothing listens, to stand in for a stopped service. */
export function stopped(url: string): string {
  const u = new URL(url);
  u.port = "1";
  return u.toString();
}

/**
 * Builds the app with real connections from the test environment (docker compose up -d).
 * Pass `databaseUrl` / `redisUrl` to point one of them somewhere else.
 */
export function testApp(urls: { databaseUrl?: string; redisUrl?: string } = {}) {
  const deps: AppDeps = {
    db: createDatabase(urls.databaseUrl ?? (process.env.DATABASE_URL as string)),
    redis: createRedis(urls.redisUrl ?? (process.env.REDIS_URL as string)),
  };
  deps.redis.on("error", () => {}); // expected when pointing at a stopped Redis
  const app = buildApp(deps);
  app.addHook("onClose", async () => {
    await Promise.allSettled([deps.db.end({ timeout: 1 }), deps.redis.quit()]);
    deps.redis.disconnect();
  });
  return app;
}
