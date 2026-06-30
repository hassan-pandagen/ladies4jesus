import "server-only";
import { createClient } from "next-sanity";

// Write client — used ONLY in server code (API routes / server actions).
// The write token must never be exposed to the browser: it is read from a
// non-public env var and this module is guarded by `server-only`.
export const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "yhnrn8rr",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});

export function hasWriteToken(): boolean {
  return Boolean(process.env.SANITY_API_WRITE_TOKEN);
}
