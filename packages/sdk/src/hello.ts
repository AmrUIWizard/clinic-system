import { z } from "zod";

/** `GET /v1/hello`: the walking skeleton, proves web → API works. Removed when real endpoints exist. */
export const helloResponse = z.object({ message: z.string() }).meta({ id: "HelloResponse" });
export type HelloResponse = z.infer<typeof helloResponse>;
