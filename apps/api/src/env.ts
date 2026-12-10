import { z } from "zod";

const schema = z.object({
  PORT: z.coerce.number().int().min(1).default(3001),
  HOST: z.string().min(1).default("localhost"),
  DATABASE_URL: z.url(),
  REDIS_URL: z.url(),
  // Shared secret of the web server (ADR 03); long enough that it can't be guessed.
  INTERNAL_API_KEY: z.string().min(32),
});

/** Settings read from the environment once at start (see .env.example). */
export type Env = {
  port: number;
  host: string;
  databaseUrl: string;
  redisUrl: string;
  internalApiKey: string;
};

/** Checks the environment and fails fast, naming what is missing or wrong (never the values). */
export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const result = schema.safeParse(source);
  if (!result.success) {
    throw new Error(`Invalid environment (see .env.example):\n${z.prettifyError(result.error)}`);
  }
  const env = result.data;
  return {
    port: env.PORT,
    host: env.HOST,
    databaseUrl: env.DATABASE_URL,
    redisUrl: env.REDIS_URL,
    internalApiKey: env.INTERNAL_API_KEY,
  };
}
