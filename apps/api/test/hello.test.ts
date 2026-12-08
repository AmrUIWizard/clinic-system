import { describe, expect, it } from "vitest";
import { buildApp } from "../src/app.ts";

describe("GET /hello", () => {
  it("returns the greeting", async () => {
    const app = buildApp();
    const response = await app.inject({ method: "GET", url: "/hello" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ message: "Hello from the clinic API" });
  });
});
