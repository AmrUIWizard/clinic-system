import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// ADR 01: a module imports another module only through its index.ts.
// The rule lives in the root biome.json; these files are written inside src/modules so the rule applies.
const root = resolve(import.meta.dirname, "../../..");
const modules = join(root, "apps/api/src/modules");
const a = join(modules, "zz-boundary-test-a");
const b = join(modules, "zz-boundary-test-b");

function lint(file: string) {
  const result = spawnSync(
    join(root, "node_modules/.bin/biome"),
    ["lint", "--reporter=json", join(a, file)],
    { cwd: root, encoding: "utf8" },
  );
  const report: { diagnostics: { category: string }[] } = JSON.parse(result.stdout);
  return report.diagnostics.map((d) => d.category);
}

beforeAll(() => {
  mkdirSync(a, { recursive: true });
  mkdirSync(b, { recursive: true });
  writeFileSync(join(b, "service.ts"), "export const s = 1;\n");
  writeFileSync(join(b, "index.ts"), 'export { s } from "./service.ts";\n');
  writeFileSync(
    join(a, "deep.ts"),
    'import { s } from "../zz-boundary-test-b/service.ts";\n\nexport const x = s;\n',
  );
  writeFileSync(
    join(a, "public.ts"),
    'import { s } from "../zz-boundary-test-b/index.ts";\n\nexport const x = s;\n',
  );
  writeFileSync(join(a, "own.ts"), 'import { x } from "./public.ts";\n\nexport const y = x;\n');
  writeFileSync(
    join(a, "platform.ts"),
    'import { id } from "../../platform/columns.ts";\n\nexport const x = id;\n',
  );
  writeFileSync(
    join(a, "around.ts"),
    'import { s } from "../../modules/zz-boundary-test-b/service.ts";\n\nexport const x = s;\n',
  );
});

afterAll(() => {
  rmSync(a, { recursive: true, force: true });
  rmSync(b, { recursive: true, force: true });
});

describe("module boundaries (ADR 01)", () => {
  it("fails when a module imports a file inside another module", () => {
    expect(lint("deep.ts")).toContain("lint/style/noRestrictedImports");
  });

  it("allows importing another module through its index.ts", () => {
    expect(lint("public.ts")).not.toContain("lint/style/noRestrictedImports");
  });

  it("fails when the deep import goes round through ../../modules", () => {
    expect(lint("around.ts")).toContain("lint/style/noRestrictedImports");
  });

  it("allows the shared platform code", () => {
    expect(lint("platform.ts")).not.toContain("lint/style/noRestrictedImports");
  });

  it("allows imports inside the same module", () => {
    expect(lint("own.ts")).not.toContain("lint/style/noRestrictedImports");
  });
});
