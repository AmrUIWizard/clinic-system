import { createDatabase } from "@repo/db";
import { buildApp } from "./app.ts";
import { loadEnv } from "./env.ts";
import { createRedis } from "./infrastructure/redis.ts";

const env = loadEnv();
const db = createDatabase(env.databaseUrl);
const redis = createRedis(env.redisUrl);

const app = buildApp({ db, redis }, env, { logger: true });
redis.on("error", (error) => app.log.warn({ err: error }, "redis connection error"));

app.addHook("onClose", async () => {
  await Promise.allSettled([db.end({ timeout: 5 }), redis.quit()]);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    app.close().then(() => process.exit(0));
  });
}

try {
  await app.listen({ port: env.port, host: env.host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
