import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const placeholderStories = [
  { name: "Sarah M.", title: "God Restored My Marriage", excerpt: "After years of pain and distance, I never thought we'd make it. But God had other plans..." },
  { name: "Anonymous", title: "From Addiction to Freedom", excerpt: "I was trapped for so long. The night I cried out to Jesus changed everything for me..." },
  { name: "Diane T.", title: "He Carried Me Through Grief", excerpt: "Losing my mother felt like losing my world. Through those dark months, His presence was real..." },
  { name: "Keisha R.", title: "A Miracle in the Hospital Room", excerpt: "The doctors gave us no hope. But we serve a God who doesn't read medical reports the same way..." },
  { name: "Maria L.", title: "Finding Faith After Doubt", excerpt: "I walked away from the church for 10 years. Coming back was the best decision of my life..." },
  { name: "Tanya B.", title: "He Provided When I Had Nothing", excerpt: "Single mom, zero in my account, and rent due in 3 days. What happened next still brings me to tears..." },
];

export default function StoriesPage() {
  return (
    <>
      <PageHero
        title="Stories & Testimonies"
        subtitle="Real women. Real faith. Real God. These are the stories of His work in everyday lives."
        image="/images/card-stories.jpeg"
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {placeholderStories.map((s) => (
            <article key={s.title} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-soft">
                  <Heart size={16} className="text-rose" />
                </span>
                <span className="text-sm font-medium text-plum">{s.name}</span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                {s.title}
              </h3>
              <p className="flex-1 text-sm text-foreground/70 leading-relaxed">{s.excerpt}</p>
              <span className="mt-4 text-sm font-medium text-rose/50 italic">
                Full story coming soon
              </span>
            </article>
          ))}
        </div>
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
