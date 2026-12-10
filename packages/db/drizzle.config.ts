import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "drizzle-kit";

// Migrations run as the migration role (docker/postgres/01-roles.sh); the API uses the app role.
const envFile = resolve(process.cwd(), "../../.env"); // drizzle-kit runs from packages/db
if (!process.env.MIGRATION_DATABASE_URL && existsSync(envFile)) process.loadEnvFile(envFile);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/schema/index.ts",
  out: "./migrations",
  dbCredentials: { url: process.env.MIGRATION_DATABASE_URL ?? "" },
  strict: true,
  verbose: true,
});
