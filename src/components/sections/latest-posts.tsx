import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getRecentPosts } from "@/sanity/queries";

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** Homepage teaser of the latest blog posts. Renders nothing until there is at
 *  least one published post, so the homepage is unaffected until then. */
export async function LatestPosts() {
  const posts = await getRecentPosts(3);
  if (posts.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mb-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              Latest News
            </h2>
            <p className="mt-1 text-foreground/70">Fresh updates from our fellowship</p>
          </div>
          <Link href="/blog" className="font-medium text-rose-deep underline-offset-4 hover:underline">
            View all posts &rarr;
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p._id}
              href={`/blog/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              {p.imageUrl && (
                <div className="relative h-44 w-full overflow-hidden">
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
                  <span className="mb-2 text-xs text-foreground/75">{formatDate(p.publishedAt)}</span>
                )}
                <h3 className="mb-2 text-lg font-semibold text-plum group-hover:text-rose-deep" style={{ fontFamily: "var(--font-heading)" }}>
                  {p.title}
                </h3>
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
      </Container>
    </section>
  );
}
