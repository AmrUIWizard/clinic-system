import { afterAll, describe, expect, it } from "vitest";
import { internalKey, testApp } from "./helpers.ts";

describe("GET /v1/hello", () => {
  const app = testApp();
  afterAll(() => app.close());

  it("returns the greeting", async () => {
    const response = await app.inject({ method: "GET", url: "/v1/hello", headers: internalKey });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ message: "Hello from the clinic API" });
  });
});
