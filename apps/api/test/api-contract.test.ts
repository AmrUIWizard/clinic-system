import { readFileSync } from "node:fs";
import {
  commonErrors,
  defineErrors,
  MAX_REASON_LENGTH,
  page,
  pageQuery,
  problem,
  reasonText,
} from "@repo/sdk";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { fail } from "../src/common/errors/index.ts";
import { isInternalKey, withProblems } from "../src/common/http/index.ts";
import { openApiSpec, SPEC_FILE } from "../src/openapi.ts";
import { internalKey, testApp } from "./helpers.ts";

// FND-05: API contract from Zod to OpenAPI to a generated client.

const testErrors = defineErrors({ taken: { status: 409, code: "stale_version" } });
const handler = vi.fn();
const createBody = z.strictObject({ name: z.string().min(1).max(100), reason: reasonText });
const animals = ["ant", "bee", "cat", "dog", "eel"];

const app = testApp();

beforeAll(async () => {
  // Test-only routes, added the same way a module adds its routes.
  app.register(
    async (api) => {
      const typed = api.withTypeProvider<ZodTypeProvider>();
      typed.post(
        "/zz-test/items",
        {
          schema: {
            body: createBody,
            response: withProblems({ 201: z.object({ ok: z.boolean() }) }),
          },
        },
        async (_request, reply) => {
          handler();
          return reply.code(201).send({ ok: true });
        },
      );
      typed.get("/zz-test/conflict", async () => fail(testErrors.taken, "Saved by someone else"));
      typed.get("/zz-test/crash", async () => {
        throw new Error("database password is secret");
      });
      typed.get(
        "/zz-test/animals",
        { schema: { querystring: pageQuery, response: withProblems({ 200: page(z.string()) }) } },
        async (request) => {
          const start = request.query.cursor ? animals.indexOf(request.query.cursor) + 1 : 0;
          const items = animals.slice(start, start + request.query.limit);
          const last = items.at(-1);
          const more = last !== undefined && animals.indexOf(last) < animals.length - 1;
          return { items, nextCursor: more ? last : null };
        },
      );
    },
    { prefix: "/v1" },
  );
  await app.ready();
});

afterAll(() => app.close());

const get = (url: string) => app.inject({ method: "GET", url, headers: internalKey });

describe("AC 1, 2: the committed spec matches the routes", () => {
  it("packages/sdk/openapi.json is what the API generates now (else run `bun sdk:generate`)", async () => {
    expect(await openApiSpec()).toBe(readFileSync(SPEC_FILE, "utf8"));
  });
});

describe("AC 3: unknown or invalid fields", () => {
  it("refuses an unknown field with 400 validation_failed; the handler never runs", async () => {
    handler.mockClear();
    const response = await app.inject({
      method: "POST",
      url: "/v1/zz-test/items",
      headers: internalKey,
      payload: { name: "A", reason: "Late", isAdmin: true },
    });

    expect(response.statusCode).toBe(400);
    expect(response.headers["content-type"]).toMatch(/^application\/problem\+json/);
    expect(response.json()).toMatchObject({
      code: "validation_failed",
      errors: [{ path: "body.isAdmin", code: "unrecognized_keys" }],
    });
    expect(handler).not.toHaveBeenCalled();
  });

  it("refuses an invalid field and names it", async () => {
    handler.mockClear();
    const response = await app.inject({
      method: "POST",
      url: "/v1/zz-test/items",
      headers: internalKey,
      payload: { name: "", reason: "Late" },
    });

    expect(response.statusCode).toBe(400);
    expect(response.json().errors).toEqual([expect.objectContaining({ path: "body.name" })]);
    expect(handler).not.toHaveBeenCalled();
  });

  it("runs the handler for a valid body", async () => {
    handler.mockClear();
    const response = await app.inject({
      method: "POST",
      url: "/v1/zz-test/items",
      headers: internalKey,
      payload: { name: "A", reason: "Late" },
    });

    expect(response.statusCode).toBe(201);
    expect(handler).toHaveBeenCalledOnce();
  });
});

describe("AC 4: every error is problem+json", () => {
  it.each([
    ["a declared error", "/v1/zz-test/conflict", 409, "stale_version"],
    ["an unknown route", "/v1/zz-test/nothing-here", 404, "not_found"],
    ["an unexpected crash", "/v1/zz-test/crash", 500, "internal_error"],
  ])("%s", async (_, url, status, code) => {
    const response = await get(url);
    const body = response.json();

    expect(response.statusCode).toBe(status);
    expect(response.headers["content-type"]).toMatch(/^application\/problem\+json/);
    expect(problem.parse(body)).toEqual(body); // exactly { type, title, status, code, detail?, errors }
    expect(body).toMatchObject({ status, code, errors: [] });
  });

  it("keeps the detail of a declared error", async () => {
    expect((await get("/v1/zz-test/conflict")).json().detail).toBe("Saved by someone else");
  });

  it("never sends the details of a crash", async () => {
    expect((await get("/v1/zz-test/crash")).body).not.toContain("secret");
  });

  it("answers bad JSON with 400 bad_request", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v1/zz-test/items",
      headers: { ...internalKey, "content-type": "application/json" },
      payload: "{not json",
    });
    expect(response.statusCode).toBe(400);
    expect(response.json().code).toBe(commonErrors.badRequest.code);
  });
});

describe("AC 5: X-Internal-Key", () => {
  it.each([
    ["no key", {}],
    ["a wrong key", { "x-internal-key": "wrong" }],
    ["a key one character off", { "x-internal-key": `${internalKey["x-internal-key"]}x` }],
  ])("refuses %s with 401 internal_key_invalid", async (_, headers) => {
    const response = await app.inject({ method: "GET", url: "/v1/hello", headers });
    expect(response.statusCode).toBe(401);
    expect(response.json().code).toBe("internal_key_invalid");
  });

  it("refuses an unknown route without the key too (401, not 404)", async () => {
    const response = await app.inject({ method: "GET", url: "/v1/zz-test/nothing-here" });
    expect(response.statusCode).toBe(401);
  });

  it("lets /health and /ws through without the key", async () => {
    const health = await app.inject({ method: "GET", url: "/health" });
    expect(health.statusCode).not.toBe(401);
    const ws = await app.inject({ method: "GET", url: "/ws" });
    expect(ws.statusCode).toBe(404); // no route yet (FND-10), but not refused
  });

  it("accepts the right key", async () => {
    expect((await get("/v1/hello")).statusCode).toBe(200);
  });

  it("compares hashes of the same length, whatever is sent (constant time)", () => {
    const expected = Buffer.alloc(32, 1);
    expect(isInternalKey(undefined, expected)).toBe(false);
    expect(isInternalKey(["a", "b"], expected)).toBe(false);
    expect(isInternalKey("x".repeat(10_000), expected)).toBe(false);
  });
});

describe("AC 6: lists with ?cursor=&limit=", () => {
  it("returns { items, nextCursor } and pages through with the cursor", async () => {
    const first = (await get("/v1/zz-test/animals?limit=2")).json();
    expect(first).toEqual({ items: ["ant", "bee"], nextCursor: "bee" });
    const last = (await get("/v1/zz-test/animals?limit=10&cursor=bee")).json();
    expect(last).toEqual({ items: ["cat", "dog", "eel"], nextCursor: null });
  });

  it("uses 20 when limit is left out", () => {
    expect(pageQuery.parse({}).limit).toBe(20);
  });

  it("refuses limit above 100", async () => {
    const response = await get("/v1/zz-test/animals?limit=101");
    expect(response.statusCode).toBe(400);
    expect(response.json().errors).toEqual([
      expect.objectContaining({ path: "querystring.limit", code: "too_big" }),
    ]);
  });
});

describe("AC 7: free text only in reason fields (FR-DPR-02)", () => {
  it("a reason takes up to 500 characters", () => {
    expect(reasonText.safeParse("a".repeat(MAX_REASON_LENGTH)).success).toBe(true);
    expect(reasonText.safeParse("a".repeat(MAX_REASON_LENGTH + 1)).success).toBe(false);
    expect(reasonText.safeParse("   ").success).toBe(false);
  });

  // Walks every request schema in the spec, so a new endpoint is checked without a new test.
  type Schema = {
    type?: string | string[];
    maxLength?: number;
    enum?: unknown[];
    const?: unknown;
    format?: string;
    pattern?: string;
    properties?: Record<string, Schema>;
    additionalProperties?: boolean | Schema;
    items?: Schema;
    $ref?: string;
  };
  type Spec = {
    paths: Record<
      string,
      Record<
        string,
        {
          parameters?: { name: string; schema: Schema }[];
          requestBody?: { content: Record<string, { schema: Schema }> };
        }
      >
    >;
    components: { schemas: Record<string, Schema> };
  };
  const spec: Spec = JSON.parse(readFileSync(SPEC_FILE, "utf8"));
  const resolveRef = (s: Schema): Schema =>
    s.$ref ? (spec.components.schemas[s.$ref.split("/").at(-1) ?? ""] ?? s) : s;

  const MEDICAL = /note|diagnos|medical|symptom|prescri|treatment/i;

  /** Problems with one field; `name` is the property name. */
  function check(name: string, raw: Schema, where: string): string[] {
    const s = resolveRef(raw);
    const types = [s.type].flat();
    const found: string[] = [];
    if (MEDICAL.test(name)) found.push(`${where}: no field for medical notes`);
    if (types.includes("object")) {
      if (s.additionalProperties !== false) found.push(`${where}: use z.strictObject`);
      for (const [key, value] of Object.entries(s.properties ?? {})) {
        found.push(...check(key, value, `${where}.${key}`));
      }
    }
    if (types.includes("array") && s.items) found.push(...check(name, s.items, `${where}[]`));
    if (types.includes("string") && !s.enum && s.const === undefined && !s.format && !s.pattern) {
      const max = s.maxLength;
      if (max === undefined) found.push(`${where}: string without maxLength`);
      else if (max > 200 && name !== "reason") found.push(`${where}: long free text`);
      else if (max > MAX_REASON_LENGTH) found.push(`${where}: reason over 500`);
    }
    return found;
  }

  it("every request field is short, or a reason of up to 500 characters", () => {
    const found: string[] = [];
    for (const [path, operations] of Object.entries(spec.paths)) {
      for (const [method, op] of Object.entries(operations)) {
        const where = `${method.toUpperCase()} ${path}`;
        for (const p of op.parameters ?? [])
          found.push(...check(p.name, p.schema, `${where} ${p.name}`));
        for (const media of Object.values(op.requestBody?.content ?? {})) {
          found.push(...check("body", media.schema, `${where} body`));
        }
      }
    }
    expect(found).toEqual([]);
  });

  it("the check itself catches a long free-text field and a medical-notes field", () => {
    const body: Schema = {
      type: "object",
      additionalProperties: false,
      properties: {
        comment: { type: "string", maxLength: 2000 },
        doctorNotes: { type: "string", maxLength: 100 },
      },
    };
    expect(check("body", body, "body")).toEqual([
      "body.comment: long free text",
      "body.doctorNotes: no field for medical notes",
    ]);
  });
});
