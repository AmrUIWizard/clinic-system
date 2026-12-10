/**
 * API contract shared by apps/api and apps/web (ADR 08): hand-written Zod schemas and error codes,
 * one folder per module. The generated client is in `@repo/sdk/client`.
 */
export * from "./common/index.ts";
export * from "./health/index.ts";
export * from "./hello.ts";
