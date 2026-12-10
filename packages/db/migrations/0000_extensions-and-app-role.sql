-- Hand-written (Technical Design §4.1, ADR 02, ADR 04). Runs as the migration role.

-- Extensions used by later migrations: citext (email), pg_trgm (name / phone search),
-- btree_gist (EXCLUDE constraints that stop double booking, ADR 02).
CREATE EXTENSION IF NOT EXISTS citext;
--> statement-breakpoint
CREATE EXTENSION IF NOT EXISTS pg_trgm;
--> statement-breakpoint
CREATE EXTENSION IF NOT EXISTS btree_gist;
--> statement-breakpoint

-- The API's role (clinic_app) may read and write rows, but never change the schema.
-- Every table and sequence the migration role creates from now on gets these rights.
GRANT USAGE ON SCHEMA public TO clinic_app;
--> statement-breakpoint
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO clinic_app;
--> statement-breakpoint
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO clinic_app;
