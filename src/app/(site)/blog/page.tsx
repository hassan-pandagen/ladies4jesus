import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { getPosts } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export const metadata = pageMeta({
  title: "Blog & News",
  description:
    "News and updates from the Ladies 4 Jesus community — what God is doing among us and around our fellowship.",
  path: "/blog",
});

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero
        eyebrow="News"
        title="Blog & News"
        subtitle="Updates and happenings from our fellowship."
        image="/images/card-thoughts.jpeg"
      />

      <Container className="py-16 sm:py-20">
        {posts.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
            <p className="text-lg font-medium text-plum">No posts yet.</p>
            <p className="mt-2 text-foreground/60">Check back soon for news from our community.</p>
          </div>
        ) : (
          <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p._id}
                href={`/blog/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                {p.imageUrl && (
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={p.imageUrl}
                      alt={p.imageAlt || p.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  {p.publishedAt && (
                    <span className="mb-2 text-xs text-foreground/50">{formatDate(p.publishedAt)}</span>
                  )}
                  <h2 className="mb-2 text-lg font-semibold text-plum group-hover:text-rose-deep" style={{ fontFamily: "var(--font-heading)" }}>
                    {p.title}
                  </h2>
                  {p.excerpt && (
                    <p className="flex-1 text-sm leading-relaxed text-foreground/70">{p.excerpt}</p>
                  )}
                  <span className="mt-4 text-sm font-medium text-rose-deep group-hover:underline">
                    Read more &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
