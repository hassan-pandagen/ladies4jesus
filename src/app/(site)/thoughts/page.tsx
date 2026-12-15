import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ThoughtsBrowser, type ThoughtItem } from "@/components/thoughts-browser";
import { getDevotionals, DEVOTIONAL_CATEGORY_LABELS } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export const metadata = pageMeta({
  title: "Devotionals — Thoughts to Ponder",
  description:
    "Short daily devotionals and encouragement rooted in scripture, to strengthen your walk with Jesus.",
  path: "/thoughts",
});

export default async function ThoughtsPage() {
  const rows = await getDevotionals();

  const items: ThoughtItem[] = rows.map((r) => ({
    _id: r._id,
    slug: r.slug,
    title: r.title,
    scripture: r.scripture,
    category: r.category ? DEVOTIONAL_CATEGORY_LABELS[r.category] ?? r.category : null,
    excerpt: r.excerpt,
    date: r.publishedAt,
    imageUrl: r.imageUrl,
    imageAlt: r.imageAlt,
  }));

  return (
    <>
      <PageHero
        eyebrow="Devotionals"
        title="Thoughts to Ponder"
        subtitle="Short devotionals and encouragement to carry you through your day."
        image="/images/card-thoughts.jpeg"
      />

      <Container className="py-16 sm:py-20">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            Latest Devotionals
          </h2>
          <p className="mt-2 text-foreground/70">Fresh encouragement, rooted in scripture</p>
        </div>

        <ThoughtsBrowser items={items} />
      </Container>
    </>
  );
}
