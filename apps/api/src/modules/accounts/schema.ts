import { sql } from "drizzle-orm";
import { boolean, check, date, index, pgTable, text, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import {
  activeFlag,
  citext,
  id,
  timestamps,
  timestamptz,
  version,
} from "../../platform/columns.ts";
import { branch } from "../organization/index.ts";

// Technical Design §4.3. Sessions and email tokens come with ACC-01 / ACC-05.

export const languages = ["ar", "en"] as const;

export const appUser = pgTable(
  "app_user",
  {
    id: id(),
    name: text("name").notNull(),
    email: citext("email").notNull(),
    phone: text("phone"),
    language: text("language", { enum: languages }).notNull().default("ar"),
    isOwner: boolean("is_owner").notNull().default(false),
    ...activeFlag,
    joinedOn: date("joined_on").notNull().defaultNow(),
    ...version,
    ...timestamps,
  },
  (t) => [
    uniqueIndex("app_user_email_key").on(t.email),
    // Only one Owner
    uniqueIndex("app_user_one_owner_key").on(t.isOwner).where(sql`${t.isOwner}`),
    index("app_user_name_trgm_idx").using("gin", sql`${t.name} gin_trgm_ops`),
    index("app_user_phone_idx").on(t.phone),
    check("app_user_language_check", sql`${t.language} in ('ar', 'en')`),
  ],
);

/** Password hash (Argon2id, ADR 03), kept apart from the user row. */
export const credential = pgTable("credential", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => appUser.id),
  passwordHash: text("password_hash").notNull(),
  passwordChangedAt: timestamptz("password_changed_at").notNull().defaultNow(),
  ...timestamps,
});

export const roles = ["receptionist_admin", "receptionist", "doctor", "accountant"] as const;

/** A person's role in one branch; the same person can work in several branches. */
export const branchMember = pgTable(
  "branch_member",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => appUser.id),
    branchId: uuid("branch_id")
      .notNull()
      .references(() => branch.id),
    role: text("role", { enum: roles }).notNull(),
    ...activeFlag,
    ...version,
    ...timestamps,
  },
  (t) => [
    uniqueIndex("branch_member_user_branch_key").on(t.userId, t.branchId),
    index("branch_member_branch_role_idx").on(t.branchId, t.role).where(sql`${t.active}`),
    check(
      "branch_member_role_check",
      sql`${t.role} in ('receptionist_admin', 'receptionist', 'doctor', 'accountant')`,
    ),
  ],
);
