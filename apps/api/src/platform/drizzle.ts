import { drizzle } from "drizzle-orm/postgres-js";
import * as accounts from "../modules/accounts/schema.ts";
import * as organization from "../modules/organization/schema.ts";
import type { Database } from "./db.ts";

/** Drizzle on top of the PostgreSQL pool, with every module's tables. */
export function createDrizzle(db: Database) {
  return drizzle(db, { schema: { ...accounts, ...organization } });
}

export type Drizzle = ReturnType<typeof createDrizzle>;
