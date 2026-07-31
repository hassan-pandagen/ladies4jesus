import type { Metadata } from "next";
import { siteConfig } from "./site";

/** Default social share image. Resolved against metadataBase (www) at build. */
export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-home.png",
  width: 1536,
  height: 1024,
  alt: siteConfig.name,
};

/**
 * Per-page metadata with a self-referencing canonical.
 *
 * Next.js merges metadata *shallowly* — a page that sets `openGraph` or
 * `twitter` REPLACES the layout's version wholesale rather than deep-merging.
 * So this builds the complete objects (image, siteName, type included) to make
 * sure no page silently drops the og:image or card type.
 *
 * `path` must be the page's own path (e.g. "/stories") — canonicals are set
 * per page because relative values resolve against metadataBase, not the route.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description?: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
}): Metadata {
  const desc = description ?? siteConfig.description;
  const ogImage = image ?? DEFAULT_OG_IMAGE;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: desc,
      url: path,
      siteName: siteConfig.name,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: [ogImage.url],
    },
  };
}
