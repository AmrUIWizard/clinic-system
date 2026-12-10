import { afterEach, describe, expect, it } from "vitest";
import { stopped, testApp } from "./helpers.ts";

// FND-02: needs `docker compose up -d` (PostgreSQL and Redis from .env).
describe("GET /health", () => {
  let app: ReturnType<typeof testApp>;
  afterEach(() => app.close());

  it("returns 200 when the database and Redis are up (AC 2)", async () => {
    app = testApp();
    const response = await app.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ok", database: "ok", redis: "ok" });
  });

  it("returns 503 naming Redis when Redis is stopped (AC 3)", async () => {
    app = testApp({ redisUrl: stopped(process.env.REDIS_URL as string) });
    const response = await app.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(503);
    expect(response.json()).toEqual({ status: "error", database: "ok", redis: "error" });
  });

  it("returns 503 naming the database when it is stopped", async () => {
    app = testApp({ databaseUrl: stopped(process.env.DATABASE_URL as string) });
    const response = await app.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(503);
    expect(response.json()).toEqual({ status: "error", database: "error", redis: "ok" });
  });
});
