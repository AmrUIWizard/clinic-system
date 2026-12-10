// Dev seed (FND-03 AC 4, 5): the Owner, the fields (BR-ORG-02), the visit types (FR-SCH-07)
// and one sample branch with a Receptionist Admin, so you can sign in once ACC-01 is built.
// Safe to run again: existing rows are kept, nothing is duplicated.
// The go-live seed for real data comes with GOL-01.
import { hash } from "@node-rs/argon2";
import { eq } from "drizzle-orm";
import { createDatabase, createDrizzle, type Drizzle, type Transaction } from "../client.ts";
import { appUser, branchMember, credential } from "../schema/accounts.ts";
import { branch, field, visitType } from "../schema/organization.ts";

export const SEED_OWNER_EMAIL = "owner@clinic.local";
export const SEED_ADMIN_EMAIL = "admin@clinic.local";

async function ensureUser(
  tx: Transaction,
  user: { name: string; email: string; isOwner?: boolean },
  passwordHash: string,
) {
  await tx.insert(appUser).values(user).onConflictDoNothing();
  const [row] = await tx
    .select({ id: appUser.id })
    .from(appUser)
    .where(eq(appUser.email, user.email));
  if (!row) throw new Error(`Seed: user ${user.email} missing`);
  await tx.insert(credential).values({ userId: row.id, passwordHash }).onConflictDoNothing();
  return row.id;
}

export async function seed(orm: Drizzle, password: string) {
  // Argon2id with the library defaults, like the Accounts module (ADR 03); the hash carries its settings.
  const passwordHash = await hash(password);

  await orm.transaction(async (tx) => {
    await tx
      .insert(field)
      .values([
        { nameEn: "Internal Medicine", nameAr: "باطنة" },
        { nameEn: "Orthopedics", nameAr: "عظام" },
        { nameEn: "Dentistry", nameAr: "أسنان" },
      ])
      .onConflictDoNothing();

    await tx
      .insert(visitType)
      .values([
        { code: "new", nameEn: "New", nameAr: "جديد", defaultMinutes: 30 },
        { code: "follow_up", nameEn: "Follow-up", nameAr: "متابعة", defaultMinutes: 15 },
        { code: "procedure", nameEn: "Procedure", nameAr: "إجراء", defaultMinutes: 30 },
      ])
      .onConflictDoNothing();

    await ensureUser(
      tx,
      { name: "Clinic Owner", email: SEED_OWNER_EMAIL, isOwner: true },
      passwordHash,
    );

    await tx
      .insert(branch)
      .values({
        nameEn: "Main branch",
        nameAr: "الفرع الرئيسي",
        address: "Sample address",
        phone: "0220000000",
      })
      .onConflictDoNothing();
    const [main] = await tx
      .select({ id: branch.id })
      .from(branch)
      .where(eq(branch.nameEn, "Main branch"));
    if (!main) throw new Error("Seed: sample branch missing");

    const adminId = await ensureUser(
      tx,
      { name: "Branch Admin", email: SEED_ADMIN_EMAIL },
      passwordHash,
    );
    await tx
      .insert(branchMember)
      .values({ userId: adminId, branchId: main.id, role: "receptionist_admin" })
      .onConflictDoNothing();
  });
}

// Run from the command line: bun db:seed
if (import.meta.main) {
  const url = process.env.DATABASE_URL;
  const password = process.env.SEED_PASSWORD;
  if (!url || !password) {
    console.error("DATABASE_URL and SEED_PASSWORD are needed (see .env.example)");
    process.exit(1);
  }
  const db = createDatabase(url);
  try {
    await seed(createDrizzle(db), password);
    console.log(
      `Seed done. Sign in as ${SEED_OWNER_EMAIL} or ${SEED_ADMIN_EMAIL} with SEED_PASSWORD.`,
    );
  } finally {
    await db.end();
  }
}
