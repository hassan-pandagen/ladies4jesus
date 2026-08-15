import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PortableText } from "@/components/portable-text";
import { getPostBySlug, getAllPostSlugs } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPostBySlug(slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.excerpt || undefined,
    path: `/blog/${slug}`,
    image: p.imageUrl ? { url: p.imageUrl, alt: p.imageAlt || p.title } : undefined,
  });
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  // Article structured data — Ladies 4 Jesus is the publisher/author.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    ...(post.excerpt ? { description: post.excerpt } : {}),
    ...(post.imageUrl ? { image: [post.imageUrl] } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      "@id": `${siteConfig.url}/#organization`,
    },
  };

  return (
    <Container className="py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-rose-deep hover:underline">
          <ArrowLeft size={16} /> Back to all posts
        </Link>

        <article className="mt-6">
          <header className="mb-6">
            <h1 className="text-4xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              {post.title}
            </h1>
            {post.publishedAt && (
              <p className="mt-2 text-sm text-foreground/60">{formatDate(post.publishedAt)}</p>
            )}
          </header>

          {post.imageUrl && (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-md">
              <Image
                src={post.imageUrl}
                alt={post.imageAlt || post.title}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 768px, 100vw"
                preload
              />
            </div>
          )}

          <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
            <PortableText value={post.body} />
          </div>
        </article>
      </div>
    </Container>
  );
}
