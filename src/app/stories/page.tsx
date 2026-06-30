import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StoriesBrowser, type StoryItem } from "@/components/stories-browser";
import { getTestimonies, getSiteSettings } from "@/sanity/queries";

// Fallback content if the CMS is empty or unreachable, so the page always renders.
const fallbackStories: StoryItem[] = [
  { _id: "f1", name: "Sarah M.", title: "God Restored My Marriage", excerpt: "After years of pain and distance, I never thought we'd make it. But God had other plans...", imageUrl: null },
  { _id: "f2", name: "Anonymous", title: "From Addiction to Freedom", excerpt: "I was trapped for so long. The night I cried out to Jesus changed everything for me...", imageUrl: null },
  { _id: "f3", name: "Diane T.", title: "He Carried Me Through Grief", excerpt: "Losing my mother felt like losing my world. Through those dark months, His presence was real...", imageUrl: null },
];

export const revalidate = 60;

export default async function StoriesPage() {
  const [rows, settings] = await Promise.all([getTestimonies(), getSiteSettings()]);

  const stories: StoryItem[] =
    rows.length > 0
      ? rows.map((r) => ({
          _id: r._id,
          name: r.displayName || r.name || "Anonymous",
          title: r.title,
          excerpt: r.story,
          imageUrl: r.imageUrl,
        }))
      : fallbackStories;

  return (
    <>
      <PageHero
        eyebrow="Testimonies"
        title="Stories & Testimonies"
        subtitle="Real women. Real faith. Real God. These are the stories of His work in everyday lives."
        image={settings.sectionImageUrls?.stories ?? "/images/banner-stories.png"}
        banner={settings.sectionBanners?.stories}
      />

      <Container className="py-16 sm:py-20">
        <div className="mb-12 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              Community Testimonies
            </h2>
            <p className="mt-1 text-foreground/70">Encouraging stories submitted by women in our community</p>
          </div>
          <Button href="/stories/submit">Share Your Story</Button>
        </div>

        <StoriesBrowser items={stories} />
      </Container>

      <section className="bg-blush-tint py-16">
        <Container className="text-center">
          <h2 className="text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            Has God done something in your life?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-foreground/70">
            Your story could be the encouragement another woman needs today. Share it — anonymously if you prefer.
          </p>
          <Button href="/stories/submit" size="lg" className="mt-8">
            Share Your Story
          </Button>
        </Container>
      </section>
    </>
  );
}
