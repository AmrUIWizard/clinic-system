// Public surface of @repo/db: the connection factory. Tables: `@repo/db/schema` or `@repo/db/schema/<module>`.
export {
  createDatabase,
  createDrizzle,
  type Database,
  type Drizzle,
  type Transaction,
} from "./client.ts";
