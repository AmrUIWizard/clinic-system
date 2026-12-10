import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema/index.ts";

export type Database = postgres.Sql;

/** PostgreSQL connection pool. */
export function createDatabase(url: string): Database {
  return postgres(url, {
    connect_timeout: 2, // seconds; a stopped database fails fast instead of hanging requests
    onnotice: () => {},
  });
}

/** Drizzle on top of the pool, with every module's tables. */
export function createDrizzle(db: Database) {
  return drizzle(db, { schema });
}

export type Drizzle = ReturnType<typeof createDrizzle>;

/** The `tx` passed to `orm.transaction(async (tx) => …)`; module functions take it first (ADR 01). */
export type Transaction = Parameters<Parameters<Drizzle["transaction"]>[0]>[0];
