import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getAllDevotionalSlugs, getAllTestimonyIds } from "@/sanity/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  const staticPaths = [
    "",
    "/stories",
    "/thoughts",
    "/qa",
    "/paint-praise",
    "/got-jesus",
    "/about",
    "/contact",
    "/stories/submit",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.7,
  }));

  const [slugs, ids] = await Promise.all([getAllDevotionalSlugs(), getAllTestimonyIds()]);

  const devotionals: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${base}/thoughts/${slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const stories: MetadataRoute.Sitemap = ids.map((id) => ({
    url: `${base}/stories/${id}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...devotionals, ...stories];
}
