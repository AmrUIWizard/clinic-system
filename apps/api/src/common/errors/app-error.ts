import type { ErrorCode, ErrorDefinition } from "@repo/sdk";

/** One invalid field, as sent in `errors[]`. */
export type FieldError = { path: string; code: string; message: string };

/** An error the API answers on purpose; the error handler turns it into problem+json. */
export class AppError extends Error {
  readonly status: number;
  readonly code: ErrorCode;
  readonly detail: string | undefined;
  readonly errors: FieldError[];

  constructor(
    error: ErrorDefinition & { code: ErrorCode },
    detail?: string,
    errors: FieldError[] = [],
  ) {
    super(detail ?? error.code);
    this.name = "AppError";
    this.status = error.status;
    this.code = error.code;
    this.detail = detail;
    this.errors = errors;
  }
}

/** Stops the request with one of the declared errors: `fail(bookingErrors.slotTaken)`. */
export function fail(error: ErrorDefinition & { code: ErrorCode }, detail?: string): never {
  throw new AppError(error, detail);
}
