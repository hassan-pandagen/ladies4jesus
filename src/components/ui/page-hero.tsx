import { Container } from "./container";

type BannerSet = { mobile: string | null; desktop: string | null; full: string | null } | null;

type PageHeroProps = {
  title: string;
  subtitle?: string;
  /** Small uppercase label above the title, e.g. the section name. */
  eyebrow?: string;
  /** Single fallback image (used when no Sanity renditions are available). */
  image: string;
  imageAlt?: string;
  /** Responsive focal-cropped renditions from Sanity (preferred). */
  banner?: BannerSet;
};

/**
 * Compact, designed page header: a focal-cropped photo background with the
 * site's own typography set over a brand-plum gradient (white text, always
 * legible — even on light pastel photos). Wide crop on desktop, taller crop on
 * mobile, anchored to each image's focal point so the subject is never cut.
 */
export function PageHero({
  title,
  subtitle,
  eyebrow,
  image,
  imageAlt = "",
  banner,
}: PageHeroProps) {
  const desktop = banner?.desktop ?? image;
  const mobile = banner?.mobile ?? banner?.desktop ?? image;

  return (
    <section className="relative isolate flex min-h-[clamp(260px,38vh,400px)] items-end overflow-hidden">
      {/* Background photo */}
      <div className="absolute inset-0 -z-10">
        {/* <img> inside <picture> is the standard art-direction pattern. */}
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={desktop} />
          <img src={mobile} alt={imageAlt} className="h-full w-full object-cover" />
        </picture>
        {/* Brand gradient: dark plum at the bottom (where the text sits) fading to
            a lighter wash up top so the photo still reads. The title and
            sentence rely on this layer for their contrast. */}
        <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/72 to-plum/40" />
      </div>

      <Container className="relative w-full pb-10 pt-24 text-center sm:pb-12">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-white">
            {/* Soft plum glow behind the label only: keeps it above 4.5:1 over
                bright spots without darkening the whole photo. */}
            <span className="relative inline-block before:absolute before:-inset-x-6 before:-inset-y-2 before:-z-10 before:rounded-full before:bg-plum/50 before:blur-md before:content-['']">
              {eyebrow}
            </span>
          </p>
        )}
        <h1
          className="text-4xl font-semibold text-white drop-shadow-sm sm:text-5xl md:text-6xl"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/90 drop-shadow-sm">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
