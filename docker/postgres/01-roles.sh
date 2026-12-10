#!/bin/sh
# Runs once, when the PostgreSQL container starts with an empty volume.
# Creates the two roles of Technical Design §4 / ADR 04:
#   clinic_migration: owns the database, runs migrations (creates tables, extensions)
#   clinic_app:       used by the API; only reads and writes rows (rights given by the first migration)
set -eu

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<SQL
CREATE ROLE clinic_migration LOGIN PASSWORD '${POSTGRES_MIGRATION_PASSWORD}';
CREATE ROLE clinic_app LOGIN PASSWORD '${POSTGRES_APP_PASSWORD}';
ALTER DATABASE "${POSTGRES_DB}" OWNER TO clinic_migration;
SQL
