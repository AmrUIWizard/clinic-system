/**
 * API contract shared by apps/api and apps/web.
 * For now hand-written types; FND-05 replaces them with Zod schemas,
 * the generated OpenAPI spec and the generated client.
 */

/** Response of `GET /hello`, used by the walking skeleton until real endpoints exist. */
export type HelloResponse = {
  message: string;
};
