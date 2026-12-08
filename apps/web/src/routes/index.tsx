import type { HelloResponse } from "@repo/sdk";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

// Runs on the web server only: the browser talks to apps/web, never to the API directly (Technical Design §2.2).
const getHello = createServerFn({ method: "GET" }).handler(async () => {
  const apiUrl = process.env.API_URL ?? "http://localhost:3001";
  const response = await fetch(`${apiUrl}/hello`);
  if (!response.ok) throw new Error(`API responded ${response.status}`);
  const body: HelloResponse = await response.json();
  return body.message;
});

export const Route = createFileRoute("/")({
  loader: () => getHello(),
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
