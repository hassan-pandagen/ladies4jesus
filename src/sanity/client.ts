import { createClient } from "next-sanity";

// projectId + dataset are public (safe to commit). The optional token is only
// needed for draft/private reads and stays in the environment (never committed).
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "yhnrn8rr",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-01-01",
  useCdn: true,
  token: process.env.SANITY_API_READ_TOKEN,
});
