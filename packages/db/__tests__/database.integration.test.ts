import { verify } from "@node-rs/argon2";
import { eq, sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { createDatabase, createDrizzle } from "../src/client.ts";
import { appUser, credential } from "../src/schema/accounts.ts";
import { field, visitType } from "../src/schema/organization.ts";
import { SEED_OWNER_EMAIL, seed } from "../src/seed/index.ts";

// FND-03: needs `docker compose up -d` and `bun db:migrate`.
function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing (see .env.example)`);
  return value;
}

const db = createDatabase(env("DATABASE_URL"));
const orm = createDrizzle(db);
const password = env("SEED_PASSWORD");

afterAll(() => db.end());

describe("migrations (AC 1)", () => {
  it("installed the extensions", async () => {
    const rows = await db<{ extname: string }[]>`select extname from pg_extension`;
    expect(rows.map((r) => r.extname)).toEqual(
      expect.arrayContaining(["btree_gist", "citext", "pg_trgm"]),
    );
  });

  it("created the first tables", async () => {
    const rows = await db<{ tablename: string }[]>`
      select tablename from pg_tables where schemaname = 'public'`;
    expect(rows.map((r) => r.tablename)).toEqual(
      expect.arrayContaining([
        "app_user",
        "credential",
        "branch",
        "branch_member",
        "field",
        "visit_type",
      ]),
    );
  });
});

describe("database roles (AC 3)", () => {
  it("the API connects as the app role", async () => {
    const [row] = await db<{ user: string }[]>`select current_user as user`;
    expect(row?.user).toBe("clinic_app");
  });

  it("the app role cannot change the schema", async () => {
    await expect(db`create table should_not_exist (id int)`).rejects.toThrow(/permission denied/);
  });

  it("tables are owned by the migration role", async () => {
    const rows = await db<{ owner: string }[]>`
      select distinct tableowner as owner from pg_tables where schemaname = 'public'`;
    expect(rows.map((r) => r.owner)).toEqual(["clinic_migration"]);
  });
});

describe("dev seed (AC 4, 5)", () => {
  it("creates the Owner, fields, visit types and a branch with a Receptionist Admin", async () => {
    await seed(orm, password);

    const [owner] = await orm.select().from(appUser).where(eq(appUser.email, SEED_OWNER_EMAIL));
    expect(owner?.isOwner).toBe(true);
    const [cred] = await orm
      .select()
      .from(credential)
      .where(eq(credential.userId, owner?.id ?? ""));
    expect(cred?.passwordHash).toMatch(/^\$argon2id\$/);
    expect(await verify(cred?.passwordHash ?? "", password)).toBe(true);

    const fields = await orm.select({ nameEn: field.nameEn }).from(field);
    expect(fields.map((f) => f.nameEn)).toEqual(
      expect.arrayContaining(["Internal Medicine", "Orthopedics", "Dentistry"]),
    );
    const types = await orm.select().from(visitType);
    expect(Object.fromEntries(types.map((t) => [t.code, t.defaultMinutes]))).toEqual({
      new: 30,
      follow_up: 15,
      procedure: 30,
    });

    const [admin] = await db<{ role: string }[]>`
      select m.role from branch_member m join app_user u on u.id = m.user_id
      where u.email = 'admin@clinic.local'`;
    expect(admin?.role).toBe("receptionist_admin");
  });

  it("running it again duplicates nothing", async () => {
    const count = () =>
      db<{ n: number }[]>`
        select (select count(*) from app_user) + (select count(*) from credential)
             + (select count(*) from branch) + (select count(*) from branch_member)
             + (select count(*) from field) + (select count(*) from visit_type) as n`;
    const [before] = await count();
    await seed(orm, password);
    const [after] = await count();
    expect(after?.n).toBe(before?.n);
  });
});

describe("data model conventions (Technical Design §4.1)", () => {
  it("ids are UUID v7", async () => {
    const [owner] = await orm.select({ id: appUser.id }).from(appUser).limit(1);
    expect(owner?.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    );
  });

  it("emails are case-insensitive and unique", async () => {
    await expect(
      orm.insert(appUser).values({ name: "Copy", email: SEED_OWNER_EMAIL.toUpperCase() }),
    ).rejects.toThrow();
  });

  it("there is only one Owner", async () => {
    await expect(
      orm.transaction(async (tx) => {
        await tx
          .insert(appUser)
          .values({ name: "Second owner", email: "second@clinic.local", isOwner: true });
      }),
    ).rejects.toThrow();
    const owners = await orm.select().from(appUser).where(sql`${appUser.isOwner}`);
    expect(owners).toHaveLength(1);
  });
});
