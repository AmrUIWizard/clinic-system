import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseEnv } from "node:util";
import { defineConfig } from "vitest/config";

// Tests use the same settings as `bun dev`: the root .env, or .env.example when there is none.
const root = resolve(import.meta.dirname, "../..");
const envFile = [".env", ".env.example"].map((f) => resolve(root, f)).find((f) => existsSync(f));

export default defineConfig({
  test: {
    env: envFile ? (parseEnv(readFileSync(envFile, "utf8")) as Record<string, string>) : {},
  },
});
