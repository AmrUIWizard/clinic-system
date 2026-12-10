import { z } from "zod";

/** State of one dependency. */
export const healthState = z.enum(["ok", "error"]);
export type HealthState = z.infer<typeof healthState>;

/** `GET /health`: 200 when every dependency is ok, 503 otherwise. */
export const healthResponse = z
  .object({
    status: healthState,
    database: healthState,
    redis: healthState,
  })
  .meta({ id: "HealthResponse" });

export type HealthResponse = z.infer<typeof healthResponse>;
