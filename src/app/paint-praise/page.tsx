import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import {
  Palette,
  BookOpen,
  Users,
  Heart,
  Sparkles,
  Music,
  Gift,
  Star,
  MapPin,
  Images,
  CalendarDays,
} from "lucide-react";
import {
  getPaintPraisePage,
  getPaintPraiseEvents,
  type PaintPraiseEvent,
} from "@/sanity/queries";

export const revalidate = 60;

const ICONS = {
  palette: Palette,
  book: BookOpen,
  users: Users,
  heart: Heart,
  sparkles: Sparkles,
  music: Music,
  gift: Gift,
  star: Star,
} as const;

const iconFor = (name: string) => ICONS[name as keyof typeof ICONS] ?? Palette;

// Shown until Toy fills in the Studio (Paint & Praise → Page Content).
const defaultFeatures = [
  {
    icon: "palette",
    title: "Create together",
    body: "Everyone paints the same guided piece to take home — no experience needed. Think “paint & sip,” but centered on Jesus (and no drinks — just praise).",
  },
  {
    icon: "book",
    title: "Devotional & testimony",
    body: "Each gathering includes a short devotional and a testimony — a time to be encouraged in the Word and hear what God has done.",
  },
  {
    icon: "users",
    title: "Small & personal",
    body: "Groups are kept intimate — limited to 20 ladies — so there's room for real connection and conversation.",
  },
];

const DEFAULTS = {
  subtitle: "A time for ladies to create, worship, and be encouraged together.",
  introHeading: "What is Paint & Praise?",
  introBody:
    "Paint & Praise brings ladies groups together to create a painting while sharing in a devotional and testimony. It's a relaxed, joyful time of worship and encouragement — no artistic experience required.",
  locationHeading: "Available near Chattanooga, TN",
  locationBody:
    "Paint & Praise is offered to local ladies groups within about two hours of Chattanooga, Tennessee. Have a group that would love to host one? We'd be delighted to bring it to you.",
  ctaLabel: "Inquire About Hosting",
  galleryHeading: "From Our Classes",
};

// Pinned to the ministry's own timezone so a UTC server never renders the
// wrong day for an evening event.
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  });

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
  });

function EventCard({ event, past }: { event: PaintPraiseEvent; past?: boolean }) {
  const meta = [event.location, event.hostGroup].filter(Boolean).join(" · ");

  return (
    // `relative` + the stretched link on the title below makes the whole card
    // clickable without nesting an <a> inside an <a> (invalid HTML) — the
    // signup button stays separately clickable via z-10.
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg ${
        past ? "opacity-90" : ""
      }`}
    >
      {event.imageUrl && (
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {event.date && (
          <p className="text-xs font-bold uppercase tracking-widest text-rose/80">
            {formatDate(event.date)}
            {!past && ` · ${formatTime(event.date)}`}
          </p>
        )}
        <h3
          className="text-xl font-semibold text-plum"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Link
            href={`/paint-praise/${event.route}`}
            className="after:absolute after:inset-0 group-hover:text-rose-deep"
          >
            {event.title}
          </Link>
        </h3>
        {meta && (
          <p className="flex items-center gap-1.5 text-sm text-foreground/60">
            <MapPin size={14} className="shrink-0" />
            {meta}
          </p>
        )}
        {event.description && (
          <p className="text-sm leading-relaxed text-foreground/75">{event.description}</p>
        )}
        {past ? (
          <span className="mt-auto pt-3 text-sm font-medium text-rose-deep group-hover:underline">
            View event &rarr;
          </span>
        ) : (
          <div className="mt-auto flex flex-col gap-2 pt-3">
            {event.spotsNote && (
              <span className="text-xs font-semibold text-rose-deep">{event.spotsNote}</span>
            )}
            {/* z-10 lifts the button above the title's stretched link. */}
            <Button
              href={event.signupUrl || "/contact"}
              className="relative z-10 w-full justify-center"
              {...(event.signupUrl
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {event.signupUrl ? "Save My Spot" : "Ask About This Event"}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}

export default async function PaintAndPraisePage() {
  const [page, events] = await Promise.all([getPaintPraisePage(), getPaintPraiseEvents()]);

  const features =
    page && page.features.length > 0 ? page.features : defaultFeatures;

  // Standalone photos only — an event's own photos live on its event page, so
  // they aren't repeated down here.
  const gallery = page?.gallery ?? [];

  return (
    <>
      <PageHero
        eyebrow="Create & Worship"
        title="Paint & Praise"
        subtitle={page?.subtitle || DEFAULTS.subtitle}
        image={page?.imageUrl || "/images/botanical.jpeg"}
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-semibold text-plum"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {page?.introHeading || DEFAULTS.introHeading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/75">
            {page?.introBody || DEFAULTS.introBody}
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3">
          {features.map(({ icon, title, body }, i) => {
            const Icon = iconFor(icon);
            return (
              <div
                key={i}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush-soft text-rose-deep">
                  <Icon size={24} />
                </span>
                <h3
                  className="text-xl font-semibold text-plum"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/75">{body}</p>
              </div>
            );
          })}
        </div>

        {/* Upcoming events — managed in the Studio (Paint & Praise → Events) */}
        {events.upcoming.length > 0 && (
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="mb-8 text-center">
              <h2
                className="flex items-center justify-center gap-2 text-3xl font-semibold text-plum"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <CalendarDays size={26} className="text-rose" /> Upcoming Events
              </h2>
              <p className="mt-2 text-foreground/70">Come join us — all are welcome</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {events.upcoming.map((e) => (
                <EventCard key={e._id} event={e} />
              ))}
            </div>
          </div>
        )}

        {/* Location + invitation */}
        <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-blush bg-blush-tint p-8 text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-rose-deep shadow-sm">
            <MapPin size={20} />
          </span>
          <h3
            className="mt-4 text-2xl font-semibold text-plum"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {page?.locationHeading || DEFAULTS.locationHeading}
          </h3>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-foreground/75">
            {page?.locationBody || DEFAULTS.locationBody}
          </p>
          <Button href="/contact" size="lg" className="mt-6">
            {page?.ctaLabel || DEFAULTS.ctaLabel}
          </Button>
        </div>

        {/* Past events */}
        {events.past.length > 0 && (
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="mb-8 text-center">
              <h2
                className="text-3xl font-semibold text-plum"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Past Gatherings
              </h2>
              <p className="mt-2 text-foreground/70">A look back at where we&apos;ve been</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {events.past.map((e) => (
                <EventCard key={e._id} event={e} past />
              ))}
            </div>
          </div>
        )}

        {/* Photo gallery — event photos + standalone photos from the Studio */}
        {gallery.length > 0 && (
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="mb-8 text-center">
              <h2
                className="flex items-center justify-center gap-2 text-3xl font-semibold text-plum"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <Images size={26} className="text-rose" />{" "}
                {page?.galleryHeading || DEFAULTS.galleryHeading}
              </h2>
              <p className="mt-2 text-foreground/70">A peek at past paintings and gatherings</p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {gallery.map((g, i) => (
                <figure key={i} className="overflow-hidden rounded-2xl shadow-sm">
                  <div className="relative aspect-square w-full">
                    <Image
                      src={g.imageUrl}
                      alt={g.caption || "Paint & Praise photo"}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      sizes="(min-width: 768px) 25vw, 50vw"
                    />
                  </div>
                  {g.caption && (
                    <figcaption className="bg-card px-3 py-2 text-center text-xs text-foreground/70">
                      {g.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
