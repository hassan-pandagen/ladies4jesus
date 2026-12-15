import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CommentForm } from "@/components/comment-form";
import { ReportButton } from "@/components/report-button";
import type { Metadata } from "next";
import { getTestimonyById, getApprovedComments, getAllTestimonyIds } from "@/sanity/queries";
import { isUploadedVideoUrl } from "@/lib/video";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const s = await getTestimonyById(id);
  if (!s) return {};
  const title = s.title || `A Testimony from ${s.name}`;
  const desc = (s.story || "").slice(0, 155);
  return pageMeta({
    title,
    description: desc || undefined,
    path: `/stories/${id}`,
    image: s.imageUrl ? { url: s.imageUrl, alt: title } : undefined,
  });
}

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
  const directVideo = story.videoUrl && isUploadedVideoUrl(story.videoUrl) ? story.videoUrl : null;
  const embedUrl = story.videoUrl && !directVideo ? toEmbedUrl(story.videoUrl) : null;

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
            <p className="mt-2 text-sm text-foreground/75">
              Shared by {story.name}
              {story.publishedAt && <> &middot; {formatDate(story.publishedAt)}</>}
            </p>
          </header>

          {story.imageUrl && (
            <div className="relative mb-8 aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md">
              <Image src={story.imageUrl} alt={story.imageAlt || story.title || "Testimony"} fill className="object-cover" sizes="(min-width: 768px) 768px, 100vw" />
            </div>
          )}

          {directVideo && (
            <div className="mb-8 aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-md">
              {/* Known gap (docs/accessibility-checks.md): visitor-uploaded videos
                  have no captions file yet, so there is no <track> to add. */}
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video src={directVideo} controls playsInline className="h-full w-full" />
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
            <ReportButton targetType="story" storyId={story._id} targetLabel={story.title || `Story by ${story.name}`} />
          </div>
        </article>

        {/* Comments */}
        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            <MessageCircle size={22} className="text-rose" />
            Encouragements {comments.length > 0 && <span className="text-base font-normal text-foreground/75">({comments.length})</span>}
          </h2>

          <div className="mt-6 space-y-4">
            {comments.length === 0 && (
              <p className="text-sm text-foreground/75">Be the first to leave an encouraging word.</p>
            )}
            {comments.map((c) => {
              return (
                <div key={c._id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-semibold text-plum">{c.name}</span>
                    <ReportButton targetType="comment" storyId={story._id} targetLabel={`Comment by ${c.name}`} compact />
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
              <p className="rounded-xl border border-border bg-card p-5 text-sm text-foreground/75">
                Comments are turned off for this story.
              </p>
            )}
          </div>
        </section>
      </div>
    </Container>
  );
}
