import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Flag, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CommentForm } from "@/components/comment-form";
import { getTestimonyById, getApprovedComments, getAllTestimonyIds } from "@/sanity/queries";
import { siteConfig } from "@/lib/site";

export const revalidate = 60;

export async function generateStaticParams() {
  const ids = await getAllTestimonyIds();
  return ids.map((id) => ({ id }));
}

// Convert a YouTube/Vimeo watch URL into an embeddable URL.
function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
    }
    if (u.hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function StoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = await getTestimonyById(id);
  if (!story) notFound();

  const comments = await getApprovedComments(id);
  const embedUrl = story.videoUrl ? toEmbedUrl(story.videoUrl) : null;

  const reportStory = `mailto:${siteConfig.reportEmail}?subject=${encodeURIComponent(
    `Report story: ${story.title || story._id}`
  )}&body=${encodeURIComponent(`I'd like to report this story (${story._id}) for review.\n\nReason:`)}`;

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/stories" className="inline-flex items-center gap-2 text-sm font-medium text-rose-deep hover:underline">
          <ArrowLeft size={16} /> Back to all stories
        </Link>

        <article className="mt-6">
          <header className="mb-6">
            {story.title && (
              <h1 className="text-4xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                {story.title}
              </h1>
            )}
            <p className="mt-2 text-sm text-foreground/60">
              Shared by {story.name}
              {story.publishedAt && <> &middot; {formatDate(story.publishedAt)}</>}
            </p>
          </header>

          {story.imageUrl && (
            <div className="relative mb-8 aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md">
              <Image src={story.imageUrl} alt={story.title || "Testimony"} fill className="object-cover" sizes="(min-width: 768px) 768px, 100vw" />
            </div>
          )}

          {embedUrl && (
            <div className="mb-8 aspect-video w-full overflow-hidden rounded-2xl shadow-md">
              <iframe
                src={embedUrl}
                title="Video testimony"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          <div className="whitespace-pre-line text-lg leading-relaxed text-foreground/85">{story.story}</div>

          <div className="mt-8 border-t border-border pt-4">
            <a href={reportStory} className="inline-flex items-center gap-1.5 text-xs text-foreground/50 hover:text-rose-deep">
              <Flag size={13} /> Report this story
            </a>
          </div>
        </article>

        {/* Comments */}
        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            <MessageCircle size={22} className="text-rose" />
            Encouragements {comments.length > 0 && <span className="text-base font-normal text-foreground/50">({comments.length})</span>}
          </h2>

          <div className="mt-6 space-y-4">
            {comments.length === 0 && (
              <p className="text-sm text-foreground/60">Be the first to leave an encouraging word.</p>
            )}
            {comments.map((c) => {
              const reportComment = `mailto:${siteConfig.reportEmail}?subject=${encodeURIComponent(
                `Report comment on story ${story._id}`
              )}&body=${encodeURIComponent(`I'd like to report a comment by ${c.name} on story ${story._id}.\n\nReason:`)}`;
              return (
                <div key={c._id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-semibold text-plum">{c.name}</span>
                    <a href={reportComment} className="text-foreground/30 hover:text-rose-deep" aria-label="Report comment">
                      <Flag size={13} />
                    </a>
                  </div>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/75">{c.body}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            {story.allowComments ? (
              <CommentForm postId={story._id} />
            ) : (
              <p className="rounded-xl border border-border bg-card p-5 text-sm text-foreground/60">
                Comments are turned off for this story.
              </p>
            )}
          </div>
        </section>
      </div>
    </Container>
  );
}
