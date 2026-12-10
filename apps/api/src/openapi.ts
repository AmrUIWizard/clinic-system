// `bun sdk:generate` step 1: writes the OpenAPI spec of every route to packages/sdk/openapi.json.
// The app is built but never started; no database or Redis connection is opened.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createDatabase } from "@repo/db";
import { buildApp } from "./app.ts";
import { createRedis } from "./infrastructure/redis.ts";

export const SPEC_FILE = resolve(import.meta.dirname, "../../../packages/sdk/openapi.json");

/** The OpenAPI document, as JSON text ending in a newline. */
export async function openApiSpec(): Promise<string> {
  const db = createDatabase("postgres://unused@localhost/unused"); // connects on the first query only
  const redis = createRedis("redis://localhost", { lazyConnect: true });
  const app = buildApp({ db, redis }, { internalApiKey: "unused-unused-unused-unused-unused" });
  try {
    await app.ready();
    return `${JSON.stringify(app.swagger(), null, 2)}\n`;
  } finally {
    await app.close();
    await db.end();
    redis.disconnect();
  }
}

if (import.meta.main) {
  const out = process.argv[2] ? resolve(process.argv[2]) : SPEC_FILE;
  writeFileSync(out, await openApiSpec());
  console.log(`OpenAPI spec written to ${out}`);
}
