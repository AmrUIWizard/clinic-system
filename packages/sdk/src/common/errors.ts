import { z } from "zod";

/** One error the API can answer with: its HTTP status and its stable `code` (ADR 15). */
export type ErrorDefinition = { status: number; code: string };

/** Checks a module's error list and keeps its exact codes. */
export function defineErrors<const T extends Record<string, ErrorDefinition>>(errors: T): T {
  return errors;
}

/** Codes shared by every module; module codes are prefixed with the module (`booking_slot_taken`). */
export const commonErrors = defineErrors({
  badRequest: { status: 400, code: "bad_request" },
  validationFailed: { status: 400, code: "validation_failed" },
  internalKeyInvalid: { status: 401, code: "internal_key_invalid" },
  notSignedIn: { status: 401, code: "not_signed_in" },
  forbidden: { status: 403, code: "forbidden" },
  branchAccessRevoked: { status: 403, code: "branch_access_revoked" },
  notFound: { status: 404, code: "not_found" },
  staleVersion: { status: 409, code: "stale_version" },
  payloadTooLarge: { status: 413, code: "payload_too_large" },
  unsupportedMediaType: { status: 415, code: "unsupported_media_type" },
  rateLimited: { status: 429, code: "rate_limited" },
  internalError: { status: 500, code: "internal_error" },
});

/** Every code the API can send. Each module's errors are added here, so the web can translate them all. */
export const errorCodes = [...Object.values(commonErrors)].map((e) => e.code);

export const errorCode = z.enum(errorCodes);
export type ErrorCode = z.infer<typeof errorCode>;

/** One invalid field of a request: where it is and what is wrong, as a stable key. */
export const fieldError = z.object({
  path: z.string().meta({ description: "Where the field is, e.g. `body.name` or `query.limit`" }),
  code: z.string().meta({ description: "What is wrong, e.g. `too_big`, `invalid_type`" }),
  message: z.string().meta({ description: "For developers; the web shows a translation instead" }),
});

/** Body of every error response: `application/problem+json` (RFC 9457, Technical Design §6.1). */
export const problem = z
  .object({
    type: z.string(),
    title: z.string(),
    status: z.int(),
    code: errorCode,
    detail: z.string().optional(),
    errors: z.array(fieldError),
  })
  .meta({ id: "Problem" });

export type Problem = z.infer<typeof problem>;
