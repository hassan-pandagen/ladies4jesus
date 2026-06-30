// One-off: upload local site images into Sanity's asset library and attach
// cover images to the seeded devotionals so the CMS looks populated in Studio.
// Run:  node --env-file=.env.local scripts/seed-images.mjs
import { createClient } from "@sanity/client";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN. Run with: node --env-file=.env.local scripts/seed-images.mjs");
  process.exit(1);
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "yhnrn8rr",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

const IMAGES_DIR = path.join(process.cwd(), "public", "images");

function imageRef(assetId) {
  return { _type: "image", asset: { _type: "reference", _ref: assetId } };
}

async function uploadImage(file) {
  const buffer = readFileSync(path.join(IMAGES_DIR, file));
  const asset = await client.assets.upload("image", buffer, { filename: file });
  console.log(`  ✓ uploaded ${file} -> ${asset._id}`);
  return asset._id;
}

// Map each seeded devotional to a cover image.
const devotionalCovers = {
  "devotional-1": "card-thoughts.jpeg",
  "devotional-2": "botanical.jpeg",
  "devotional-3": "cta-texture.jpeg",
  "devotional-4": "card-stories.jpeg",
  "devotional-5": "card-gotjesus.png",
  "devotional-6": "hero.jpeg",
};

async function main() {
  // 1) Upload every image in public/images so they all appear in the Studio media library.
  const allFiles = readdirSync(IMAGES_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  console.log(`Uploading ${allFiles.length} images to Sanity asset library...`);
  const assetByFile = {};
  for (const file of allFiles) {
    assetByFile[file] = await uploadImage(file);
  }

  // 2) Attach cover images to the seeded devotionals.
  console.log("Attaching cover images to devotionals...");
  for (const [docId, file] of Object.entries(devotionalCovers)) {
    const assetId = assetByFile[file];
    if (!assetId) {
      console.warn(`  ! no asset for ${file}, skipping ${docId}`);
      continue;
    }
    await client.patch(docId).set({ coverImage: imageRef(assetId) }).commit();
    console.log(`  ✓ ${docId} cover set to ${file}`);
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error("Seed failed:", err.message || err);
  process.exit(1);
});
