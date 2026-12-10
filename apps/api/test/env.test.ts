import { describe, expect, it } from "vitest";
import { loadEnv } from "../src/env.ts";

const valid = {
  DATABASE_URL: "postgres://app:pw@localhost:5432/clinic",
  REDIS_URL: "redis://localhost:6379",
  INTERNAL_API_KEY: "k".repeat(32),
};

describe("env.ts", () => {
  it("reads the settings and fills the defaults", () => {
    expect(loadEnv(valid)).toEqual({
      port: 3001,
      host: "localhost",
      databaseUrl: valid.DATABASE_URL,
      redisUrl: valid.REDIS_URL,
      internalApiKey: valid.INTERNAL_API_KEY,
    });
  });

  it("names what is missing or too short, never the values", () => {
    const run = () => loadEnv({ ...valid, INTERNAL_API_KEY: "short-secret", REDIS_URL: undefined });
    expect(run).toThrow(/INTERNAL_API_KEY/);
    expect(run).toThrow(/REDIS_URL/);
    expect(run).not.toThrow(/short-secret/);
  });
});
