/**
 * API contract shared by apps/api and apps/web.
 * For now hand-written types; FND-05 replaces them with Zod schemas,
 * the generated OpenAPI spec and the generated client.
 */

/** Response of `GET /hello`, used by the walking skeleton until real endpoints exist. */
export type HelloResponse = {
  message: string;
};

/** State of one dependency in `GET /health`. */
export type HealthState = "ok" | "error";

/** Response of `GET /health`: 200 when every dependency is ok, 503 otherwise. */
export type HealthResponse = {
  status: HealthState;
  database: HealthState;
  redis: HealthState;
};
