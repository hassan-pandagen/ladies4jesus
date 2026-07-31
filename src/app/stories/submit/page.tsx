import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { StorySubmitForm } from "@/components/story-submit-form";
import { getSiteSettings } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Share Your Story",
  description:
    "Share your testimony with the Ladies 4 Jesus community — your story could be the encouragement another woman needs today. Anonymous option available.",
  path: "/stories/submit",
});

export default async function SubmitStoryPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero
        title="Share Your Story"
        subtitle="Your testimony could be the encouragement another woman needs today. We would love to hear from you."
        image={settings.sectionImageUrls?.stories ?? "/images/banner-stories.png"}
        banner={settings.sectionBanners?.stories}
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 rounded-2xl border border-blush bg-blush-tint p-5 text-sm text-plum">
            <strong>Anonymous submissions welcome.</strong> If you prefer, leave your name blank
            or use a first name only. Your email is private and will never be published.
          </div>

          <StorySubmitForm />

          <p className="mt-6 text-center text-sm text-foreground/50">
            All submissions are reviewed before publishing. You will hear back within a few days.
          </p>
        </div>
      </Container>
    </>
  );
}
