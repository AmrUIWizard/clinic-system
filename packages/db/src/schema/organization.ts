import { sql } from "drizzle-orm";
import { check, pgTable, smallint, text, uniqueIndex } from "drizzle-orm/pg-core";
import { activeFlag, id, timestamps, version } from "../columns.ts";

// Organization & Schedules module (ADR 01) · Technical Design §4.4. Weekly shifts, unavailability and the call list come with ORG-05 … ORG-10.

export const branch = pgTable(
  "branch",
  {
    id: id(),
    nameAr: text("name_ar").notNull(),
    nameEn: text("name_en").notNull(),
    address: text("address").notNull(),
    phone: text("phone").notNull(),
    ...activeFlag,
    ...version,
    ...timestamps,
  },
  (t) => [
    // UC-22 E1: branch names are unique, ignoring case
    uniqueIndex("branch_name_ar_key").on(sql`lower(${t.nameAr})`),
    uniqueIndex("branch_name_en_key").on(sql`lower(${t.nameEn})`),
  ],
);

/** Medical field of a doctor (BR-ORG-02): Internal Medicine, Orthopedics, Dentistry. */
export const field = pgTable(
  "field",
  {
    id: id(),
    nameAr: text("name_ar").notNull(),
    nameEn: text("name_en").notNull(),
    ...activeFlag,
    ...timestamps,
  },
  (t) => [
    uniqueIndex("field_name_ar_key").on(sql`lower(${t.nameAr})`),
    uniqueIndex("field_name_en_key").on(sql`lower(${t.nameEn})`),
  ],
);

export const visitTypeCodes = ["new", "follow_up", "procedure"] as const;

/** Visit types with default durations (FR-SCH-07): New 30, Follow-up 15, Procedure 30 minutes. */
export const visitType = pgTable(
  "visit_type",
  {
    id: id(),
    code: text("code", { enum: visitTypeCodes }).notNull(),
    nameAr: text("name_ar").notNull(),
    nameEn: text("name_en").notNull(),
    defaultMinutes: smallint("default_minutes").notNull(),
    ...activeFlag,
    ...timestamps,
  },
  (t) => [
    uniqueIndex("visit_type_code_key").on(t.code),
    check("visit_type_code_check", sql`${t.code} in ('new', 'follow_up', 'procedure')`),
    check("visit_type_default_minutes_check", sql`${t.defaultMinutes} > 0`),
  ],
);
