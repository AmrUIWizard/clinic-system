import { buildApp } from "./app.ts";
import { loadConfig } from "./platform/config.ts";
import { createDatabase } from "./platform/db.ts";
import { createRedis } from "./platform/redis.ts";

const config = loadConfig();
const db = createDatabase(config.databaseUrl);
const redis = createRedis(config.redisUrl);

const app = buildApp({ db, redis }, { logger: true });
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
  await app.listen({ port: config.port, host: config.host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
