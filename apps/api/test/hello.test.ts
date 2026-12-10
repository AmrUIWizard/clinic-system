import { afterAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.ts";

describe("GET /hello", () => {
  const app = testApp();
  afterAll(() => app.close());

  it("returns the greeting", async () => {
    const response = await app.inject({ method: "GET", url: "/hello" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ message: "Hello from the clinic API" });
  });
});
