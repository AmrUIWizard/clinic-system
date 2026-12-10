import { commonErrors } from "@repo/sdk";
import { fail } from "./app-error.ts";

/** Narrows a row that may be missing; answers 404 `not_found` when it is. */
export function assertFound<T>(value: T | null | undefined, detail?: string): asserts value is T {
  if (value === null || value === undefined) fail(commonErrors.notFound, detail);
}

/** Default branch of a `switch` over a union: adding a value without a case breaks the build. */
export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}
