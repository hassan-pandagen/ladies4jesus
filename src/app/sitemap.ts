import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getAllDevotionalSlugs, getAllTestimonyIds, getAllPostSlugs } from "@/sanity/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  const staticPaths = [
    "",
    "/stories",
    "/thoughts",
    "/qa",
    "/blog",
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

  const [slugs, ids, postSlugs] = await Promise.all([
    getAllDevotionalSlugs(),
    getAllTestimonyIds(),
    getAllPostSlugs(),
  ]);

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

  const posts: MetadataRoute.Sitemap = postSlugs.map((slug) => ({
    url: `${base}/blog/${slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...devotionals, ...stories, ...posts];
}
