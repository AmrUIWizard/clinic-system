// `bun sdk:check` (CI `sdk` job, ADR 13): fails when the committed spec or client
// differ from what the API generates now. Generates into a temporary folder; touches nothing.
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { paths } from "./config.ts";
import { generate } from "./generate.ts";

function files(dir: string): Map<string, string> {
  const entries = readdirSync(dir, { recursive: true, withFileTypes: true });
  return new Map(
    entries
      .filter((e) => e.isFile())
      .map((e) => {
        const path = join(e.parentPath, e.name);
        return [relative(dir, path), readFileSync(path, "utf8")];
      }),
  );
}

const tmp = mkdtempSync(join(tmpdir(), "sdk-check-"));
try {
  const spec = join(tmp, "openapi.json");
  const client = join(tmp, "generated");
  await generate(spec, client);

  const stale: string[] = [];
  if (readFileSync(spec, "utf8") !== readFileSync(paths.spec, "utf8")) stale.push("openapi.json");
  const fresh = files(client);
  const committed = files(paths.client);
  for (const name of new Set([...fresh.keys(), ...committed.keys()])) {
    if (fresh.get(name) !== committed.get(name)) stale.push(`src/generated/${name}`);
  }

  if (stale.length > 0) {
    console.error(`The SDK is out of date in packages/sdk: ${stale.join(", ")}`);
    console.error("Run `bun sdk:generate` and commit the result.");
    process.exitCode = 1;
  } else {
    console.log("The SDK matches the API.");
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
