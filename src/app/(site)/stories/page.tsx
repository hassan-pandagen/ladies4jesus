import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StoriesBrowser, type StoryItem } from "@/components/stories-browser";
import { getTestimonies, getSiteSettings } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export const metadata = pageMeta({
  title: "Stories & Testimonies",
  description:
    "Real testimonies from women of faith — stories of how God has worked in everyday lives. Read, be encouraged, and share your own.",
  path: "/stories",
});

export default async function StoriesPage() {
  const [rows, settings] = await Promise.all([getTestimonies(), getSiteSettings()]);

  const stories: StoryItem[] = rows.map((r) => ({
    _id: r._id,
    name: r.displayName || r.name || "Anonymous",
    title: r.title,
    excerpt: r.story,
    imageUrl: r.imageUrl,
    imageAlt: r.imageAlt,
  }));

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
