import { STATUS_CODES } from "node:http";
import { commonErrors, type ErrorCode, type ErrorDefinition, type Problem } from "@repo/sdk";
import type { FastifyBaseLogger, FastifyInstance } from "fastify";
import { hasZodFastifySchemaValidationErrors } from "fastify-type-provider-zod";
import { AppError, type FieldError } from "./app-error.ts";

const PROBLEM_TYPE = "application/problem+json";

function problem(
  error: ErrorDefinition & { code: ErrorCode },
  detail?: string,
  errors: FieldError[] = [],
): Problem {
  return {
    type: "about:blank",
    title: STATUS_CODES[error.status] ?? "Error",
    status: error.status,
    code: error.code,
    ...(detail === undefined ? {} : { detail }),
    errors,
  };
}

function statusOf(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null || !("statusCode" in error)) return undefined;
  return typeof error.statusCode === "number" ? error.statusCode : undefined;
}

/** Turns any thrown value into the problem+json body (Technical Design §6.1). */
export function toProblem(error: unknown, log: FastifyBaseLogger): Problem {
  if (error instanceof AppError) return problem(error, error.detail, error.errors);

  if (hasZodFastifySchemaValidationErrors(error)) {
    const where = error.validationContext ?? "request";
    const errors = error.validation.flatMap((v): FieldError[] => {
      const path = [where, ...v.instancePath.split("/").filter(Boolean)].join(".");
      const message = v.message ?? v.keyword;
      // An unknown field is reported once per field, so the web can point at each one.
      const keys = v.params.keys;
      if (v.keyword === "unrecognized_keys" && Array.isArray(keys)) {
        return keys.map((key) => ({ path: `${path}.${String(key)}`, code: v.keyword, message }));
      }
      return [{ path, code: v.keyword, message }];
    });
    return problem(commonErrors.validationFailed, undefined, errors);
  }

  // Errors Fastify raises itself before the handler: bad JSON, body too large, wrong content type
  const status = statusOf(error);
  if (status === 413) return problem(commonErrors.payloadTooLarge);
  if (status === 415) return problem(commonErrors.unsupportedMediaType);
  if (status !== undefined && status >= 400 && status < 500)
    return problem(commonErrors.badRequest);

  log.error({ err: error }, "unhandled error");
  return problem(commonErrors.internalError);
}

/** Every error and every unknown route answers `application/problem+json`. */
export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error, request, reply) => {
    const body = toProblem(error, request.log);
    return reply.code(body.status).type(PROBLEM_TYPE).send(body);
  });

  app.setNotFoundHandler((_request, reply) => {
    return reply.code(404).type(PROBLEM_TYPE).send(problem(commonErrors.notFound));
  });
}
