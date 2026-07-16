import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, CalendarDays, Users, Images } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getPaintPraiseEvent, getAllEventRoutes } from "@/sanity/queries";

export const revalidate = 60;

export async function generateStaticParams() {
  const routes = await getAllEventRoutes();
  return routes.map((slug) => ({ slug }));
}

// Pinned to the ministry's own timezone so a UTC server never renders the
// wrong day for an evening event.
const TZ = "America/New_York";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: TZ,
  });

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  });

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getPaintPraiseEvent(slug);
  if (!event) notFound();

  const isPast = event.date != null && new Date(event.date).getTime() < Date.now();

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/paint-praise"
          className="inline-flex items-center gap-2 text-sm font-medium text-rose-deep hover:underline"
        >
          <ArrowLeft size={16} /> Back to Paint &amp; Praise
        </Link>

        <article className="mt-6">
          <header className="mb-6">
            {isPast && (
              <span className="mb-3 inline-block rounded-full bg-blush-soft px-3 py-1 text-xs font-bold uppercase tracking-widest text-rose-deep">
                Past Gathering
              </span>
            )}
            <h1
              className="text-4xl font-semibold text-plum"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {event.title}
            </h1>
            <div className="mt-4 flex flex-col gap-2 text-sm text-foreground/70">
              {event.date && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} className="shrink-0 text-rose" />
                  {formatDate(event.date)}
                  {!isPast && ` · ${formatTime(event.date)}`}
                </span>
              )}
              {event.location && (
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="shrink-0 text-rose" />
                  {event.location}
                </span>
              )}
              {event.hostGroup && (
                <span className="inline-flex items-center gap-2">
                  <Users size={16} className="shrink-0 text-rose" />
                  Hosted by {event.hostGroup}
                </span>
              )}
            </div>
          </header>

          {event.bannerUrl && (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-md">
              <Image
                src={event.bannerUrl}
                alt={event.title}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 768px, 100vw"
                preload
              />
            </div>
          )}

          {event.description && (
            <p className="text-lg leading-relaxed text-foreground/85">{event.description}</p>
          )}

          {!isPast && (
            <div className="mt-8 rounded-2xl border border-blush bg-blush-tint p-6 text-center">
              <h2
                className="text-xl font-semibold text-plum"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Come join us
              </h2>
              {event.spotsNote && (
                <p className="mt-2 text-sm font-semibold text-rose-deep">{event.spotsNote}</p>
              )}
              <Button
                href={event.signupUrl || "/contact"}
                size="lg"
                className="mt-4"
                {...(event.signupUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {event.signupUrl ? "Save My Spot" : "Ask About This Event"}
              </Button>
            </div>
          )}

          {event.photos.length > 0 && (
            <div className="mt-12">
              <h2
                className="flex items-center gap-2 text-2xl font-semibold text-plum"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <Images size={22} className="text-rose" /> Photos
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {event.photos.map((p, i) => (
                  <figure key={i} className="overflow-hidden rounded-2xl shadow-sm">
                    <div className="relative aspect-square w-full">
                      <Image
                        src={p.imageUrl}
                        alt={p.caption || event.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 640px) 33vw, 50vw"
                      />
                    </div>
                    {p.caption && (
                      <figcaption className="bg-card px-3 py-2 text-center text-xs text-foreground/70">
                        {p.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </Container>
  );
}
