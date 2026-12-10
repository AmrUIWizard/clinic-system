import { createClient } from "@repo/sdk/client";
import { createServerOnlyFn } from "@tanstack/react-start";

/**
 * The generated API client, set up with the API's address and the internal key (ADR 03).
 * Server only: the key never reaches the browser, and the browser never calls the API.
 */
export const getApi = createServerOnlyFn(() => {
  const key = process.env.INTERNAL_API_KEY;
  if (!key) throw new Error("INTERNAL_API_KEY is missing (see .env.example)");
  return createClient({
    baseUrl: process.env.API_URL ?? "http://localhost:3001",
    headers: { "X-Internal-Key": key },
  });
});
