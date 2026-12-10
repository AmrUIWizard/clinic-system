import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseEnv } from "node:util";
import { defineConfig } from "vitest/config";

// Tests use the same settings as `bun dev`: the root .env, or .env.example when there is none.
const root = resolve(import.meta.dirname, "../..");
const envFile = [".env", ".env.example"].map((f) => resolve(root, f)).find((f) => existsSync(f));

function readEnv(file: string): Record<string, string> {
  const entries = Object.entries(parseEnv(readFileSync(file, "utf8")));
  return Object.fromEntries(entries.filter((e): e is [string, string] => e[1] !== undefined));
}

/** Shared Vitest config: loads the root env file into every test. */
export default defineConfig({
  test: {
    env: envFile ? readEnv(envFile) : {},
  },
});
