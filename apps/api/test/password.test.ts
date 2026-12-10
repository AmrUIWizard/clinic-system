import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "../src/modules/accounts/index.ts";

describe("password hashing (ADR 03)", () => {
  it("uses Argon2id and verifies the right password only", async () => {
    const hash = await hashPassword("correct-horse-1");
    expect(hash).toMatch(/^\$argon2id\$/);
    expect(await verifyPassword(hash, "correct-horse-1")).toBe(true);
    expect(await verifyPassword(hash, "wrong-horse-1")).toBe(false);
  });

  it("refuses passwords shorter than 10 characters (NFR-SEC-02)", async () => {
    await expect(hashPassword("short")).rejects.toThrow(/at least 10/);
  });
});
