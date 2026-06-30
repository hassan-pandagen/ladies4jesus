// One-off: set the founder's real name as author across devotionals + Q&A.
// Run: node --env-file=.env.local scripts/set-author.mjs
import { createClient } from "@sanity/client";

const NAME = "Etoy Sharon McDaniel";
const client = createClient({
  projectId: "yhnrn8rr",
  dataset: "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

async function main() {
  const devotionals = await client.fetch(`*[_type=="devotional"]._id`);
  for (const id of devotionals) {
    await client.patch(id).set({ author: NAME }).commit();
    console.log(`  ✓ devotional ${id} author -> ${NAME}`);
  }

  const qas = await client.fetch(`*[_type=="qa"]._id`);
  for (const id of qas) {
    await client.patch(id).set({ answeredBy: NAME }).commit();
    console.log(`  ✓ qa ${id} answeredBy -> ${NAME}`);
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
