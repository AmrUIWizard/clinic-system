import swagger from "@fastify/swagger";
import { problem } from "@repo/sdk";
import type { FastifyInstance } from "fastify";
import {
  jsonSchemaTransform,
  jsonSchemaTransformObject,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import type { z } from "zod";

/**
 * Requests are checked and responses serialized with the Zod schemas from @repo/sdk (ADR 08);
 * the same schemas describe the API as OpenAPI, from which the client is generated.
 */
export function registerContract(app: FastifyInstance) {
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  app.register(swagger, {
    openapi: {
      openapi: "3.1.0",
      info: { title: "Clinic API", version: "1" },
      components: {
        securitySchemes: {
          internalKey: { type: "apiKey", in: "header", name: "X-Internal-Key" },
        },
      },
      security: [{ internalKey: [] }],
    },
    transform: jsonSchemaTransform,
    transformObject: jsonSchemaTransformObject,
  });
}

/** A route's responses plus the problem+json body every route may answer with. */
export function withProblems<T extends Record<number, z.ZodType>>(responses: T) {
  return { ...responses, "4XX": problem, "5XX": problem };
}
