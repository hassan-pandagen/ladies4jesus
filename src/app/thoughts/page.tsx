import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ThoughtsBrowser, type ThoughtItem } from "@/components/thoughts-browser";
import { getDevotionals } from "@/sanity/queries";

// Fallback content if the CMS is empty or unreachable, so the page always renders.
const fallbackThoughts: ThoughtItem[] = [
  {
    _id: "f1",
    title: "When God is Silent",
    scripture: "Psalm 46:10",
    excerpt:
      "Sometimes the silence of God feels louder than any storm. But stillness is not absence — it is invitation.",
    date: "2026-06-10",
    imageUrl: "/images/devo-1.png",
  },
  {
    _id: "f2",
    title: "You Are Enough, Because He Is",
    scripture: "Philippians 4:13",
    excerpt:
      "The lie that you are not enough is one of the enemy's oldest weapons. Here is what God says instead.",
    date: "2026-06-05",
    imageUrl: "/images/devo-2.png",
  },
  {
    _id: "f3",
    title: "Grace for the Messy Middle",
    scripture: "Romans 8:28",
    excerpt:
      "We want to jump from problem to promise, but God often does His best work in the in-between.",
    date: "2026-05-29",
    imageUrl: "/images/devo-3.png",
  },
];

export const revalidate = 60;

export default async function ThoughtsPage() {
  const rows = await getDevotionals();

  const items: ThoughtItem[] =
    rows.length > 0
      ? rows.map((r) => ({
          _id: r._id,
          title: r.title,
          scripture: r.scripture,
          excerpt: r.excerpt,
          date: r.publishedAt,
          imageUrl: r.imageUrl,
        }))
      : fallbackThoughts;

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
