import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// ADR 01, ADR 15: a module imports another module only through its index.ts,
// and common/ and infrastructure/ never import a module. The rules live in the root biome.json;
// these files are written inside apps/api/src so the rules apply to them.
const root = resolve(import.meta.dirname, "../../..");
const src = join(root, "apps/api/src");
const a = join(src, "modules/zz-boundary-test-a");
const b = join(src, "modules/zz-boundary-test-b");
const common = join(src, "common");
// common/ may not exist yet: remove it afterwards only if this test created it.
const created = [a, b, existsSync(common) ? join(common, "zz-boundary-test.ts") : common];

/** Writes a file that imports `name` from `from`. */
function importer(file: string, from: string, name = "s") {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `import { ${name} } from "${from}";\n\nexport const x = ${name};\n`);
}

function lint(file: string) {
  const result = spawnSync(
    join(root, "node_modules/.bin/biome"),
    ["lint", "--reporter=json", file],
    { cwd: root, encoding: "utf8" },
  );
  const report: { diagnostics: { category: string }[] } = JSON.parse(result.stdout);
  return report.diagnostics.map((d) => d.category);
}

const blocked = "lint/style/noRestrictedImports";

beforeAll(() => {
  mkdirSync(b, { recursive: true });
  writeFileSync(join(b, "b.lib.ts"), "export const s = 1;\n");
  writeFileSync(join(b, "index.ts"), 'export { s } from "./b.lib.ts";\n');
  mkdirSync(a, { recursive: true });
  writeFileSync(join(a, "a.constants.ts"), "export const k = 1;\n");

  // Files at the module root
  importer(join(a, "deep.ts"), "../zz-boundary-test-b/b.lib.ts");
  importer(join(a, "public.ts"), "../zz-boundary-test-b/index.ts");
  importer(join(a, "around.ts"), "../../modules/zz-boundary-test-b/b.lib.ts");
  importer(join(a, "own.ts"), "./a.constants.ts", "k");
  importer(join(a, "infra.ts"), "../../infrastructure/redis.ts", "createRedis");

  // Files one folder down: a surface or __tests__
  importer(join(a, "staff/deep.ts"), "../../zz-boundary-test-b/b.lib.ts");
  importer(join(a, "staff/public.ts"), "../../zz-boundary-test-b/index.ts");
  importer(join(a, "staff/around.ts"), "../../../modules/zz-boundary-test-b/b.lib.ts");
  importer(join(a, "staff/own.ts"), "../a.constants.ts", "k");
  importer(join(a, "staff/infra.ts"), "../../../infrastructure/redis.ts", "createRedis");
  importer(join(a, "__tests__/sibling.ts"), "../staff/own.ts", "x");

  // A layer below the modules
  importer(join(common, "zz-boundary-test.ts"), "../modules/zz-boundary-test-b/index.ts");
});

afterAll(() => {
  for (const path of created) rmSync(path, { recursive: true, force: true });
});

describe("module boundaries (ADR 01, ADR 15)", () => {
  describe.each([
    ["at the module root", ""],
    ["inside a surface folder", "staff/"],
  ])("%s", (_, folder) => {
    it("fails when importing a file inside another module", () => {
      expect(lint(join(a, `${folder}deep.ts`))).toContain(blocked);
    });

    it("fails when the deep import goes round through modules/", () => {
      expect(lint(join(a, `${folder}around.ts`))).toContain(blocked);
    });

    it("allows another module's index.ts", () => {
      expect(lint(join(a, `${folder}public.ts`))).not.toContain(blocked);
    });

    it("allows its own module's files", () => {
      expect(lint(join(a, `${folder}own.ts`))).not.toContain(blocked);
    });

    it("allows infrastructure", () => {
      expect(lint(join(a, `${folder}infra.ts`))).not.toContain(blocked);
    });
  });

  it("allows tests to import their module's surface files", () => {
    expect(lint(join(a, "__tests__/sibling.ts"))).not.toContain(blocked);
  });

  it("fails when common/ imports a module", () => {
    expect(lint(join(common, "zz-boundary-test.ts"))).toContain(blocked);
  });
});
