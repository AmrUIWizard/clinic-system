// `bun sdk:generate`: API routes → packages/sdk/openapi.json → packages/sdk/src/generated.
import { spawnSync } from "node:child_process";
import { createClient } from "@hey-api/openapi-ts";
import { clientConfig, paths } from "./config.ts";

/** Writes the spec to `spec` and the client to `client`. */
export async function generate(spec: string, client: string) {
  const result = spawnSync(process.execPath, [paths.writeSpec, spec], { encoding: "utf8" });
  if (result.status !== 0) {
    console.error(result.stderr);
    throw new Error("Writing the OpenAPI spec failed");
  }
  await createClient(clientConfig(spec, client));
}

if (import.meta.main) {
  await generate(paths.spec, paths.client);
  console.log("SDK generated: packages/sdk/openapi.json and packages/sdk/src/generated");
}
