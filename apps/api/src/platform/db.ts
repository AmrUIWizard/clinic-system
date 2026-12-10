import postgres from "postgres";

export type Database = postgres.Sql;

/** PostgreSQL connection pool. Drizzle is added on top of it in FND-03. */
export function createDatabase(url: string): Database {
  return postgres(url, {
    connect_timeout: 2, // seconds; a stopped database fails fast instead of hanging requests
    onnotice: () => {},
  });
}
