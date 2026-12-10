import { resolve } from "node:path";
import type { UserConfig } from "@hey-api/openapi-ts";

const root = resolve(import.meta.dirname, "../..");

/** Where the API writes its spec, and where the client goes. */
export const paths = {
  writeSpec: resolve(root, "apps/api/src/openapi.ts"),
  spec: resolve(root, "packages/sdk/openapi.json"),
  client: resolve(root, "packages/sdk/src/generated"),
};

/** Client generated from the OpenAPI spec (ADR 08): fetch client, types and one function per route. */
export function clientConfig(input: string, output: string): UserConfig {
  return {
    input,
    output: { path: output, importFileExtension: ".ts" },
    plugins: ["@hey-api/client-fetch", "@hey-api/typescript", "@hey-api/sdk"],
    logs: { level: "silent" },
  };
}
