import { createHash, timingSafeEqual } from "node:crypto";
import { commonErrors } from "@repo/sdk";
import type { FastifyInstance } from "fastify";
import { fail } from "../errors/index.ts";

/** Routes reachable without the key: the uptime monitor and the WebSocket (ADR 03). */
const OPEN_PATHS = new Set(["/health", "/ws"]);

const digest = (value: string) => createHash("sha256").update(value).digest();

/**
 * Compares in constant time: both sides are hashed first, so the comparison
 * takes the same time whatever the length or content of the key sent.
 */
export function isInternalKey(sent: unknown, expected: Buffer): boolean {
  if (typeof sent !== "string") return false;
  return timingSafeEqual(digest(sent), expected);
}

/** Refuses with 401 `internal_key_invalid` any request without the web server's `X-Internal-Key` (ADR 03). */
export function registerInternalKey(app: FastifyInstance, key: string) {
  const expected = digest(key);
  app.addHook("onRequest", async (request) => {
    const path = request.url.split("?")[0] ?? "";
    if (OPEN_PATHS.has(path)) return;
    if (!isInternalKey(request.headers["x-internal-key"], expected)) {
      fail(commonErrors.internalKeyInvalid);
    }
  });
}
