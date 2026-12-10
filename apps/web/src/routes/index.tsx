import { getHello } from "@repo/sdk/client";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getApi } from "../providers/sdk.ts";

// Runs on the web server only: the browser talks to apps/web, never to the API directly (Technical Design §2.2).
const fetchHello = createServerFn({ method: "GET" }).handler(async () => {
  const { data } = await getHello({ client: getApi(), throwOnError: true });
  return data.message;
});

export const Route = createFileRoute("/")({
  loader: () => fetchHello(),
  component: HomePage,
});

function HomePage() {
  const message = Route.useLoaderData();
  return (
    <main>
      <h1>Clinic System</h1>
      <p>{message}</p>
    </main>
  );
}
