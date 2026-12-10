// FND-03 AC 2: fails when the Drizzle schema has changes that no migration covers.
// Runs `drizzle-kit generate` on a copy of the migrations, so nothing in migrations/ is touched.
import { spawnSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

const copy = ".migration-check"; // relative: drizzle-kit only accepts paths inside packages/db
rmSync(copy, { recursive: true, force: true });
cpSync("migrations", `${copy}/migrations`, { recursive: true });

const result = spawnSync(
  "drizzle-kit",
  [
    "generate",
    "--dialect=postgresql",
    "--schema=./src/schema/index.ts",
    `--out=./${copy}/migrations`,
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
