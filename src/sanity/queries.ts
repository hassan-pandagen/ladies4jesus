import { client } from "./client";
import { urlFor } from "./image";

export async function getSiteSettings() {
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
}
