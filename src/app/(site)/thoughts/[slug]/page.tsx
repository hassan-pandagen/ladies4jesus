import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getDevotionalBySlug, getAllDevotionalSlugs } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = await getDevotionalBySlug(slug);
  if (!d) return {};
  const desc = (d.scriptureText || d.blocks[0]?.text || "").slice(0, 155);
  return pageMeta({
    title: d.title,
    description: desc || undefined,
    path: `/thoughts/${slug}`,
    image: d.imageUrl ? { url: d.imageUrl, alt: d.title } : undefined,
  });
}

export async function generateStaticParams() {
  const slugs = await getAllDevotionalSlugs();
  return slugs.map((slug) => ({ slug }));
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function DevotionalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const devotional = await getDevotionalBySlug(slug);
  if (!devotional) notFound();

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/thoughts" className="inline-flex items-center gap-2 text-sm font-medium text-rose-deep hover:underline">
          <ArrowLeft size={16} /> Back to all devotionals
        </Link>

        <article className="mt-6">
          <header className="mb-6">
            <h1 className="text-4xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              {devotional.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-foreground/75">
              {devotional.scripture && (
                <span className="inline-flex items-center gap-1.5 text-rose-deep">
                  <BookOpen size={14} /> {devotional.scripture}
                </span>
              )}
              {devotional.scripture && devotional.publishedAt && <span>&middot;</span>}
              {devotional.publishedAt && <span>{formatDate(devotional.publishedAt)}</span>}
            </div>
          </header>

          {devotional.imageUrl && (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-md">
              <Image src={devotional.imageUrl} alt={devotional.imageAlt || devotional.title} fill className="object-cover" sizes="(min-width: 768px) 768px, 100vw" />
            </div>
          )}

          {devotional.scriptureText && (
            <blockquote className="mb-8 rounded-2xl border-l-4 border-rose bg-blush-tint/50 px-6 py-5 text-lg italic leading-relaxed text-plum">
              &ldquo;{devotional.scriptureText}&rdquo;
              {devotional.scripture && (
                <cite className="mt-2 block text-sm font-semibold not-italic text-rose-deep">
                  — {devotional.scripture}
                </cite>
              )}
            </blockquote>
          )}

          <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
            {devotional.blocks.length > 0 ? (
              devotional.blocks.map((b, i) => {
                // Keep the editor's level: Heading -> h2, Subheading -> h3, so
                // screen-reader heading navigation matches the outline.
                if (b.style === "h2") {
                  return (
                    <h2
                      key={i}
                      className="pt-2 text-2xl font-semibold text-plum"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {b.text}
                    </h2>
                  );
                }
                if (b.style === "h3" || b.style === "h4") {
                  return (
                    <h3
                      key={i}
                      className="pt-1 text-xl font-semibold text-plum"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {b.text}
                    </h3>
                  );
                }
                if (b.style === "blockquote") {
                  return (
                    <blockquote
                      key={i}
                      className="border-l-4 border-rose/50 pl-5 italic text-foreground/75"
                    >
                      {b.text}
                    </blockquote>
                  );
                }
                return <p key={i}>{b.text}</p>;
              })
            ) : (
              <p className="text-foreground/75">This devotion is being written — check back soon.</p>
            )}
          </div>

          {devotional.author && (
            <p className="mt-8 border-t border-border pt-4 text-sm italic text-foreground/75">
              &mdash; {devotional.author}
            </p>
          )}
        </article>
      </div>
    </Container>
  );
}
