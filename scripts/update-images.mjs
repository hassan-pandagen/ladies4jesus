// Re-seed the site's primary images from the updated files in public/images:
//   - homepage hero            -> hero-home.png
//   - the six page banners     -> banner-*.png
//   - the six devotional covers-> devo-1..6.png
// Run:  node --env-file=.env.local scripts/update-images.mjs
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import path from "node:path";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN. Run with: node --env-file=.env.local scripts/update-images.mjs");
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

const imageRef = (assetId) => ({ _type: "image", asset: { _type: "reference", _ref: assetId } });

async function upload(file) {
  const buffer = readFileSync(path.join(IMAGES_DIR, file));
  const asset = await client.assets.upload("image", buffer, { filename: file });
  console.log(`  ✓ uploaded ${file}`);
  return asset._id;
}

// siteSettings.sectionImages key -> new banner file
const banners = {
  stories: "banner-stories.png",
  thoughts: "banner-thoughts.png",
  qa: "banner-qa.png",
  gotJesus: "banner-gotjesus.png",
  about: "banner-about.png",
  contact: "banner-contact.png",
};

// devotional doc id -> new cover file
const devoCovers = {
  "devotional-1": "devo-1.png",
  "devotional-2": "devo-2.png",
  "devotional-3": "devo-3.png",
  "devotional-4": "devo-4.png",
  "devotional-5": "devo-5.png",
  "devotional-6": "devo-6.png",
};

async function main() {
  // 1) Homepage hero
  console.log("Uploading homepage hero...");
  const heroId = await upload("hero-home.png");
  await client
    .patch("siteSettings")
    .set({ heroImage: imageRef(heroId) })
    .commit();
  console.log("  ✓ siteSettings.heroImage updated");

  // 2) Page banners
  console.log("Uploading page banners...");
  const sectionImages = {};
  for (const [key, file] of Object.entries(banners)) {
    sectionImages[key] = imageRef(await upload(file));
  }
  // Merge into the existing sectionImages object (keeps cta as-is).
  await client
    .patch("siteSettings")
    .setIfMissing({ sectionImages: {} })
    .set(Object.fromEntries(Object.entries(sectionImages).map(([k, v]) => [`sectionImages.${k}`, v])))
    .commit();
  console.log("  ✓ siteSettings.sectionImages updated");

  // 3) Devotional covers
  console.log("Uploading devotional covers...");
  for (const [docId, file] of Object.entries(devoCovers)) {
    const assetId = await upload(file);
    await client.patch(docId).set({ coverImage: imageRef(assetId) }).commit();
    console.log(`  ✓ ${docId} cover -> ${file}`);
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error("Update failed:", err.message || err);
  process.exit(1);
});
