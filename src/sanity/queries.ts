import { client } from "./client";
import { urlFor } from "./image";

export async function getSiteSettings() {
  try {
    const settings = await client.fetch(
      `*[_type == "siteSettings" && _id == "siteSettings"][0]{
        siteName,
        tagline,
        logo,
        heroImage,
        founderName,
        founderPhoto,
        sectionImages,
        contactEmail,
        socialLinks
      }`,
      {},
      { next: { revalidate: 60 } }
    );

    // Art-directed banner renditions (2026 best practice): each image is cropped
    // around its focal point (Sanity hotspot) to a WIDE frame for desktop and a
    // TALLER frame for mobile, so the subject is never cut off at any viewport.
    // `full` keeps the whole uncropped graphic for banners that are themselves a
    // finished design (e.g. with their own title text). All served as WebP q80
    // straight from Sanity's CDN (≈200–400 KB), the recommended size.
    const cropUrl = (img: unknown, w: number, h: number) =>
      img ? urlFor(img).width(w).height(h).fit("crop").auto("format").quality(80).url() : null;
    const fullUrl = (img: unknown) =>
      img ? urlFor(img).width(1400).auto("format").quality(80).url() : null;
    const banner = (img: unknown) =>
      img
        ? { mobile: cropUrl(img, 900, 1040), desktop: cropUrl(img, 1600, 720), full: fullUrl(img) }
        : null;

    const si = settings?.sectionImages ?? {};

    type BannerSet = { mobile: string | null; desktop: string | null; full: string | null };

    return {
      ...settings,
      logoUrl: settings?.logo
        ? urlFor(settings.logo).width(800).height(800).auto("format").quality(80).url()
        : null,
      heroImageUrl: settings?.heroImage
        ? urlFor(settings.heroImage).width(1600).height(900).fit("crop").auto("format").quality(72).url()
        : null,
      founderPhotoUrl: settings?.founderPhoto
        ? urlFor(settings.founderPhoto).width(900).height(1200).fit("crop").auto("format").quality(80).url()
        : null,
      founderName: settings?.founderName ?? null,
      aboutStory: Array.isArray(settings?.aboutStory)
        ? (settings.aboutStory as string[]).filter((p) => p && p.trim().length > 0)
        : [],
      gotJesusSteps: Array.isArray(settings?.gotJesusSteps)
        ? (settings.gotJesusSteps as { title?: string; body?: string }[])
            .filter((s) => s && (s.title || s.body))
            .map((s) => ({ title: s.title ?? "", body: s.body ?? "" }))
        : [],
      // Simple wide string per section — used by the homepage hero strip + feature cards.
      sectionImageUrls: {
        stories: cropUrl(si.stories, 1200, 800),
        thoughts: cropUrl(si.thoughts, 1200, 800),
        qa: cropUrl(si.qa, 1200, 800),
        gotJesus: cropUrl(si.gotJesus, 1200, 800),
        about: cropUrl(si.about, 1200, 800),
        contact: cropUrl(si.contact, 1200, 800),
        cta: cropUrl(si.cta, 1600, 720),
      } as Record<string, string | null>,
      // Responsive renditions per section — used by the page hero banners.
      sectionBanners: {
        stories: banner(si.stories),
        thoughts: banner(si.thoughts),
        qa: banner(si.qa),
        gotJesus: banner(si.gotJesus),
        about: banner(si.about),
        contact: banner(si.contact),
      } as Record<string, BannerSet | null>,
    };
  } catch (err) {
    // Never let a CMS hiccup crash the build/render — fall back gracefully.
    console.error("Failed to fetch site settings from Sanity:", err);
    return {
      logoUrl: null,
      heroImageUrl: null,
      founderPhotoUrl: null,
      founderName: null,
      aboutStory: [] as string[],
      gotJesusSteps: [] as { title: string; body: string }[],
      sectionImageUrls: {} as Record<string, string | null>,
      sectionBanners: {} as Record<
        string,
        { mobile: string | null; desktop: string | null; full: string | null } | null
      >,
    };
  }
}

export type Devotional = {
  _id: string;
  title: string;
  slug: string | null;
  author: string | null;
  scripture: string | null;
  category: string | null;
  excerpt: string;
  publishedAt: string | null;
  imageUrl: string | null;
};

export const DEVOTIONAL_CATEGORY_LABELS: Record<string, string> = {
  encouragement: "Encouragement",
  faith: "Faith & Trust",
  prayer: "Prayer",
  hope: "Hope",
  identity: "Identity in Christ",
  comfort: "Grief & Comfort",
  general: "General",
};

export async function getDevotionals(): Promise<Devotional[]> {
  try {
    const rows = await client.fetch(
      `*[_type == "devotional"] | order(publishedAt desc, _createdAt desc){
        _id,
        title,
        "slug": slug.current,
        author,
        scripture,
        category,
        "excerpt": pt::text(body),
        publishedAt,
        coverImage
      }`,
      {},
      { next: { revalidate: 60 } }
    );

    return (rows ?? []).map(
      (r: { coverImage?: unknown; excerpt?: string } & Omit<Devotional, "imageUrl" | "excerpt">) => ({
        ...r,
        excerpt: r.excerpt ?? "",
        imageUrl: r.coverImage
          ? urlFor(r.coverImage).width(800).height(600).fit("crop").auto("format").quality(75).url()
          : null,
      })
    );
  } catch (err) {
    console.error("Failed to fetch devotionals from Sanity:", err);
    return [];
  }
}

export type DevotionalDetail = {
  title: string;
  scripture: string | null;
  author: string | null;
  publishedAt: string | null;
  imageUrl: string | null;
  paragraphs: string[];
};

export async function getDevotionalBySlug(slug: string): Promise<DevotionalDetail | null> {
  try {
    const d = await client.fetch(
      `*[_type == "devotional" && slug.current == $slug][0]{
        title, scripture, author, publishedAt, coverImage, body
      }`,
      { slug },
      { next: { revalidate: 60 } }
    );
    if (!d) return null;
    const paragraphs: string[] = Array.isArray(d.body)
      ? d.body
          .filter((b: { _type?: string }) => b?._type === "block")
          .map((b: { children?: { text?: string }[] }) =>
            (b.children ?? []).map((c) => c.text ?? "").join("")
          )
          .filter((t: string) => t.trim().length > 0)
      : [];
    return {
      title: d.title ?? "",
      scripture: d.scripture ?? null,
      author: d.author ?? null,
      publishedAt: d.publishedAt ?? null,
      imageUrl: d.coverImage
        ? urlFor(d.coverImage).width(1200).height(675).fit("crop").auto("format").quality(78).url()
        : null,
      paragraphs,
    };
  } catch (err) {
    console.error("Failed to fetch devotional from Sanity:", err);
    return null;
  }
}

export async function getAllDevotionalSlugs(): Promise<string[]> {
  try {
    return (await client.fetch(`*[_type == "devotional" && defined(slug.current)].slug.current`)) ?? [];
  } catch {
    return [];
  }
}

export type Testimony = {
  _id: string;
  name: string | null;
  displayName: string | null;
  title: string | null;
  story: string;
  publishedAt: string | null;
  imageUrl: string | null;
};

export async function getTestimonies(): Promise<Testimony[]> {
  try {
    const rows = await client.fetch(
      `*[_type == "testimony" && status == "approved"] | order(submittedAt desc, _createdAt desc){
        _id,
        name,
        displayName,
        title,
        story,
        "publishedAt": submittedAt,
        photo
      }`,
      {},
      { next: { revalidate: 60 } }
    );

    return (rows ?? []).map(
      (r: { photo?: unknown } & Omit<Testimony, "imageUrl">) => ({
        ...r,
        imageUrl: r.photo
          ? urlFor(r.photo).width(600).height(600).fit("crop").auto("format").quality(78).url()
          : null,
      })
    );
  } catch (err) {
    console.error("Failed to fetch testimonies from Sanity:", err);
    return [];
  }
}

export type QA = {
  _id: string;
  question: string;
  answer: string;
  category: string | null;
  answeredBy: string | null;
  publishedAt: string | null;
  featured: boolean;
};

export async function getQA(): Promise<QA[]> {
  try {
    // Only show answered questions. Submitted-but-unanswered ones stay in the
    // Studio for the admin to answer; they appear publicly once an answer exists.
    const rows = await client.fetch(
      `*[_type == "qa" && defined(answer) && length(pt::text(answer)) > 0] | order(featured desc, publishedAt desc, _createdAt desc){
        _id,
        question,
        "answer": pt::text(answer),
        category,
        answeredBy,
        publishedAt,
        featured
      }`,
      {},
      { next: { revalidate: 60 } }
    );

    return (rows ?? []).map((r: Partial<QA>) => ({
      _id: r._id ?? "",
      question: r.question ?? "",
      answer: r.answer ?? "",
      category: r.category ?? null,
      answeredBy: r.answeredBy ?? null,
      publishedAt: r.publishedAt ?? null,
      featured: r.featured ?? false,
    }));
  } catch (err) {
    console.error("Failed to fetch Q&A from Sanity:", err);
    return [];
  }
}

export type TestimonyDetail = {
  _id: string;
  name: string;
  title: string | null;
  story: string;
  videoUrl: string | null;
  imageUrl: string | null;
  allowComments: boolean;
  publishedAt: string | null;
};

export async function getTestimonyById(id: string): Promise<TestimonyDetail | null> {
  try {
    const t = await client.fetch(
      `*[_type == "testimony" && _id == $id && status == "approved"][0]{
        _id, name, displayName, title, story, videoUrl, photo, allowComments,
        "publishedAt": submittedAt
      }`,
      { id },
      { next: { revalidate: 60 } }
    );
    if (!t) return null;
    return {
      _id: t._id,
      name: t.displayName || t.name || "Anonymous",
      title: t.title ?? null,
      story: t.story ?? "",
      videoUrl: t.videoUrl ?? null,
      imageUrl: t.photo ? urlFor(t.photo).width(1200).height(900).fit("crop").auto("format").quality(78).url() : null,
      allowComments: t.allowComments !== false,
      publishedAt: t.publishedAt ?? null,
    };
  } catch (err) {
    console.error("Failed to fetch testimony from Sanity:", err);
    return null;
  }
}

export async function getAllTestimonyIds(): Promise<string[]> {
  try {
    return (await client.fetch(`*[_type == "testimony" && status == "approved"]._id`)) ?? [];
  } catch {
    return [];
  }
}

export type CommentItem = {
  _id: string;
  name: string;
  body: string;
  submittedAt: string | null;
};

export type SitePage = {
  title: string;
  heading: string | null;
  subheading: string | null;
  imageUrl: string | null;
  paragraphs: string[];
  gallery: { imageUrl: string; caption: string | null }[];
};

export async function getPageBySlug(slug: string): Promise<SitePage | null> {
  try {
    const p = await client.fetch(
      `*[_type == "page" && slug.current == $slug][0]{ title, heading, subheading, coverImage, body, gallery }`,
      { slug },
      { next: { revalidate: 60 } }
    );
    if (!p) return null;
    const paragraphs: string[] = Array.isArray(p.body)
      ? p.body
          .filter((b: { _type?: string }) => b?._type === "block")
          .map((b: { children?: { text?: string }[] }) =>
            (b.children ?? []).map((c) => c.text ?? "").join("")
          )
          .filter((t: string) => t.trim().length > 0)
      : [];
    const gallery = Array.isArray(p.gallery)
      ? p.gallery.map((g: { caption?: string }) => ({
          imageUrl: urlFor(g).width(800).height(800).fit("crop").auto("format").quality(78).url(),
          caption: g.caption ?? null,
        }))
      : [];
    return {
      title: p.title ?? "",
      heading: p.heading ?? null,
      subheading: p.subheading ?? null,
      imageUrl: p.coverImage
        ? urlFor(p.coverImage).width(1600).height(720).fit("crop").auto("format").quality(80).url()
        : null,
      paragraphs,
      gallery,
    };
  } catch (err) {
    console.error("Failed to fetch page from Sanity:", err);
    return null;
  }
}

export type GalleryItem = { imageUrl: string; caption: string | null };

export type PaintPraiseFeature = { icon: string; title: string; body: string };

export type PaintPraisePage = {
  subtitle: string | null;
  imageUrl: string | null;
  introHeading: string | null;
  introBody: string | null;
  features: PaintPraiseFeature[];
  locationHeading: string | null;
  locationBody: string | null;
  ctaLabel: string | null;
  galleryHeading: string | null;
  gallery: GalleryItem[];
};

const galleryUrls = (arr: unknown): GalleryItem[] =>
  Array.isArray(arr)
    ? arr.map((g: { caption?: string }) => ({
        imageUrl: urlFor(g).width(800).height(800).fit("crop").auto("format").quality(78).url(),
        caption: g.caption ?? null,
      }))
    : [];

/** Page copy for /paint-praise. Returns null when the doc doesn't exist yet, so
 *  the page falls back to its built-in content. */
export async function getPaintPraisePage(): Promise<PaintPraisePage | null> {
  try {
    const p = await client.fetch(
      `*[_type == "paintPraise" && _id == "paintPraise"][0]{
        subtitle, coverImage, introHeading, introBody, features,
        locationHeading, locationBody, ctaLabel, galleryHeading, gallery
      }`,
      {},
      { next: { revalidate: 60 } }
    );
    if (!p) return null;
    return {
      subtitle: p.subtitle ?? null,
      imageUrl: p.coverImage
        ? urlFor(p.coverImage).width(1600).height(720).fit("crop").auto("format").quality(80).url()
        : null,
      introHeading: p.introHeading ?? null,
      introBody: p.introBody ?? null,
      features: Array.isArray(p.features)
        ? (p.features as Partial<PaintPraiseFeature>[])
            .filter((f) => f && (f.title || f.body))
            .map((f) => ({ icon: f.icon ?? "palette", title: f.title ?? "", body: f.body ?? "" }))
        : [],
      locationHeading: p.locationHeading ?? null,
      locationBody: p.locationBody ?? null,
      ctaLabel: p.ctaLabel ?? null,
      galleryHeading: p.galleryHeading ?? null,
      gallery: galleryUrls(p.gallery),
    };
  } catch (err) {
    console.error("Failed to fetch Paint & Praise page from Sanity:", err);
    return null;
  }
}

export type PaintPraiseEvent = {
  _id: string;
  /** Route segment for /paint-praise/[slug] — the slug when set, else the _id,
   *  so events created before the slug field existed still have a page. */
  route: string;
  title: string;
  date: string | null;
  location: string | null;
  hostGroup: string | null;
  description: string | null;
  imageUrl: string | null;
  signupUrl: string | null;
  spotsNote: string | null;
};

const EVENT_FIELDS = `_id, "slug": slug.current, title, date, location, hostGroup,
  description, coverImage, signupUrl, spotsNote`;

type EventRow = { _id: string; slug?: string; coverImage?: unknown } & Omit<
  PaintPraiseEvent,
  "_id" | "route" | "imageUrl"
>;

const toEvent = (r: EventRow): PaintPraiseEvent => ({
  _id: r._id,
  route: r.slug || r._id,
  title: r.title ?? "",
  date: r.date ?? null,
  location: r.location ?? null,
  hostGroup: r.hostGroup ?? null,
  description: r.description ?? null,
  imageUrl: r.coverImage
    ? urlFor(r.coverImage).width(800).height(600).fit("crop").auto("format").quality(78).url()
    : null,
  signupUrl: r.signupUrl ?? null,
  spotsNote: r.spotsNote ?? null,
});

/** Events split into upcoming/past. The split happens at request time rather
 *  than in GROQ so the 60s cached result can't pin an event to "upcoming"
 *  after its date has passed. */
export async function getPaintPraiseEvents(): Promise<{
  upcoming: PaintPraiseEvent[];
  past: PaintPraiseEvent[];
}> {
  try {
    const rows = await client.fetch(
      `*[_type == "event"] | order(date desc){ ${EVENT_FIELDS} }`,
      {},
      { next: { revalidate: 60 } }
    );
    const all: PaintPraiseEvent[] = (rows ?? []).map(toEvent);

    const now = Date.now();
    const isUpcoming = (e: PaintPraiseEvent) => e.date != null && new Date(e.date).getTime() >= now;
    return {
      // Soonest-first reads better for things that haven't happened yet.
      upcoming: all.filter(isUpcoming).reverse(),
      past: all.filter((e) => !isUpcoming(e)),
    };
  } catch (err) {
    console.error("Failed to fetch Paint & Praise events from Sanity:", err);
    return { upcoming: [], past: [] };
  }
}

export type PaintPraiseEventDetail = PaintPraiseEvent & {
  bannerUrl: string | null;
  photos: GalleryItem[];
};

/** Looks up by slug, falling back to _id so events without a slug still resolve. */
export async function getPaintPraiseEvent(route: string): Promise<PaintPraiseEventDetail | null> {
  try {
    const r = await client.fetch(
      `*[_type == "event" && (slug.current == $route || _id == $route)][0]{
        ${EVENT_FIELDS}, photos
      }`,
      { route },
      { next: { revalidate: 60 } }
    );
    if (!r) return null;
    return {
      ...toEvent(r),
      bannerUrl: r.coverImage
        ? urlFor(r.coverImage).width(1600).height(720).fit("crop").auto("format").quality(80).url()
        : null,
      photos: galleryUrls(r.photos),
    };
  } catch (err) {
    console.error("Failed to fetch Paint & Praise event from Sanity:", err);
    return null;
  }
}

export async function getAllEventRoutes(): Promise<string[]> {
  try {
    const rows = await client.fetch(`*[_type == "event"]{ _id, "slug": slug.current }`);
    return (rows ?? []).map((r: { _id: string; slug?: string }) => r.slug || r._id);
  } catch {
    return [];
  }
}

export async function getApprovedComments(postId: string): Promise<CommentItem[]> {
  try {
    const rows = await client.fetch(
      `*[_type == "comment" && post._ref == $postId && status == "approved"] | order(submittedAt asc){
        _id, name, body, submittedAt
      }`,
      { postId },
      { next: { revalidate: 30 } }
    );
    return rows ?? [];
  } catch (err) {
    console.error("Failed to fetch comments from Sanity:", err);
    return [];
  }
}

// Human-readable labels for the qa.category values defined in the schema.
export const QA_CATEGORY_LABELS: Record<string, string> = {
  faith: "Faith & Salvation",
  family: "Marriage & Family",
  prayer: "Prayer",
  bible: "Bible Study",
  general: "General",
};
