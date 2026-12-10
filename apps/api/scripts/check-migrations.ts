// FND-03 AC 2: fails when the Drizzle schema has changes that no migration covers.
// Runs `drizzle-kit generate` on a copy of the migrations, so nothing in drizzle/ is touched.
import { spawnSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

const copy = ".migration-check"; // relative: drizzle-kit only accepts paths inside apps/api
rmSync(copy, { recursive: true, force: true });
cpSync("drizzle", `${copy}/drizzle`, { recursive: true });

const result = spawnSync(
  "drizzle-kit",
  [
    "generate",
    "--dialect=postgresql",
    "--schema=./src/modules/*/schema.ts",
    `--out=./${copy}/drizzle`,
  ],
  { encoding: "utf8", shell: false },
);
rmSync(copy, { recursive: true, force: true });

const output = `${result.stdout}${result.stderr}`;
if (result.status === 0 && output.includes("No schema changes")) {
  console.log("Migrations match the schema.");
} else {
  console.error(output);
  console.error(
    "The schema has changes without a migration: run `bun db:generate` and commit the new file.",
  );
  process.exit(1);
}
