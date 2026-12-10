/** Settings read from the environment once at start (see .env.example). Fails fast when one is missing. */
export type Env = {
  port: number;
  host: string;
  databaseUrl: string;
  redisUrl: string;
};

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name} (see .env.example)`);
  return value;
}

export function loadEnv(): Env {
  return {
    port: Number(process.env.PORT ?? 3001),
    host: process.env.HOST ?? "localhost",
    databaseUrl: required("DATABASE_URL"),
    redisUrl: required("REDIS_URL"),
  };
}
