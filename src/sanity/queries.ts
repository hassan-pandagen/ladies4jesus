import { client } from "./client";
import { urlFor } from "./image";

export async function getSiteSettings() {
  try {
    const settings = await client.fetch(
      `*[_type == "siteSettings" && _id == "siteSettings"][0]{
        siteName,
        tagline,
        logo,
        contactEmail,
        socialLinks
      }`,
      {},
      { next: { revalidate: 60 } }
    );

    return {
      ...settings,
      logoUrl: settings?.logo
        ? urlFor(settings.logo).width(800).height(800).auto("format").url()
        : null,
    };
  } catch (err) {
    // Never let a CMS hiccup crash the build/render — fall back gracefully.
    console.error("Failed to fetch site settings from Sanity:", err);
    return { logoUrl: null };
  }
}
