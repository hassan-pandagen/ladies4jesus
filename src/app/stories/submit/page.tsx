import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";

export default function SubmitStoryPage() {
  return (
    <>
      <PageHero
        title="Share Your Story"
        subtitle="Your testimony could be the encouragement another woman needs today. We would love to hear from you."
        image="/images/card-stories.jpeg"
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 rounded-2xl border border-blush bg-blush-tint p-5 text-sm text-plum">
            <strong>Anonymous submissions welcome.</strong> If you prefer, leave your name blank
            or use a first name only. Your email is private and will never be published.
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <form className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-plum">
                    Your Name <span className="text-foreground/40">(optional)</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Jane or Anonymous"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-plum">
                    Email <span className="text-foreground/40">(private, never published)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-plum">
                  Story Title
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="e.g. How God restored my marriage"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                />
              </div>

              <div>
                <label htmlFor="story" className="mb-1.5 block text-sm font-medium text-plum">
                  Your Story <span className="text-rose">*</span>
                </label>
                <textarea
                  id="story"
                  rows={10}
                  placeholder="Share what God has done in your life. Be as honest and detailed as you feel comfortable with..."
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                />
                <p className="mt-1.5 text-xs text-foreground/50">
                  Minimum 100 words. Write from the heart — no perfect grammar required.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="consent"
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-border accent-rose"
                />
                <label htmlFor="consent" className="text-sm text-foreground/70 leading-relaxed">
                  I give Ladies 4 Jesus permission to publish my story on the website. I understand
                  it will be reviewed before publishing and I can request removal at any time.
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-rose py-4 text-base font-semibold text-white shadow-sm transition-all hover:bg-rose-deep hover:shadow-md"
              >
                Submit My Story
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-foreground/50">
            All submissions are reviewed by Toy before publishing. You will hear back within a few days.
          </p>
        </div>
      </Container>
    </>
  );
}
