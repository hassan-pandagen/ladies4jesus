import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSiteSettings } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "The heart and story behind Ladies 4 Jesus — a community where women encourage one another and grow closer to Christ.",
  path: "/about",
});

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const founderPhoto = settings.founderPhotoUrl ?? "/images/founder.jpeg";
  const founderName = settings.founderName ?? "Toy";

  // Editable in the Studio (Site Settings → Our Story). Falls back to default copy
  // until Toy replaces it with the accurate story.
  const storyParagraphs: string[] =
    settings.aboutStory && settings.aboutStory.length > 0
      ? settings.aboutStory
      : [
          `Ladies 4 Jesus was founded by ${founderName}, a woman of faith who knew firsthand how powerful it can be when women share their stories honestly — the struggles, the breakthroughs, and everything in between.`,
          `After years of seeing women carry their burdens alone, ${founderName} felt called to create a space where no woman would feel like she had to have it all together to belong. A place built on grace, truth, and real community.`,
          `Today, Ladies 4 Jesus is a growing online ministry where women from all walks of life come to read devotionals, submit testimonies, ask hard faith questions, and most importantly — meet Jesus.`,
        ];

  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="About Ladies 4 Jesus"
        subtitle="A community born from one woman's desire to encourage other women through faith."
        image={settings.sectionImageUrls?.about ?? "/images/banner-about.png"}
        banner={settings.sectionBanners?.about}
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-rose-deep">Our Story</span>
          <h2 className="mt-3 text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            It started with a prayer and a passion
          </h2>
          <div className="mt-6 space-y-4 text-left text-foreground/75 leading-relaxed">
            {storyParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>
              Our website was designed and built by{" "}
              <a
                href="https://www.pandacodegen.com/work/ladies-4-jesus"
                target="_blank"
                rel="noopener"
                className="font-medium text-rose-deep underline underline-offset-4 hover:text-rose-darker"
              >
                PandaCodeGen
              </a>
              .
            </p>
          </div>

          {/* Small founder credit — this page is about the ministry, not one person */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full shadow-md ring-2 ring-blush">
              <Image
                src={founderPhoto}
                alt={`${founderName}, Founder of Ladies 4 Jesus`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </span>
            <div className="text-left">
              <p className="font-display text-xl text-rose-deep">{founderName}</p>
              <p className="text-sm text-muted">Founder, Ladies 4 Jesus</p>
            </div>
          </div>

          <div className="mt-8">
            <Button href="/stories" size="lg">
              Read Our Stories
            </Button>
          </div>
        </div>

        {/* Statement of Faith */}
        <div className="mx-auto mt-20 max-w-4xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-rose-deep">What we believe</span>
            <h2 className="mt-3 text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              Statement of Faith
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {[
              "We believe the Bible is the inspired, infallible, and authoritative Word of God and is our guide for faith and daily living.",
              "We believe there is one true God, eternally existing as the Father, the Son, and the Holy Spirit.",
              "We believe that Jesus Christ is the Son of God, born of a virgin, who lived a sinless life, died on the cross for our sins, was buried, rose again on the third day, and now reigns in heaven.",
              "We believe that every person is a sinner and that salvation is a free gift of God’s grace, received by faith alone in Jesus Christ.",
              "We believe that eternal life is found only through a personal relationship with Jesus Christ.",
              "We believe that the Holy Spirit lives within every believer, providing guidance, comfort, conviction, and strength to live a life that honors God.",
              "We believe that believers should grow in their faith through prayer, Bible study, worship, fellowship, and faithful obedience to God’s Word.",
              "We believe the local church is God’s plan for encouraging believers, sharing the Gospel, and serving others.",
              "We believe in showing Christ’s love through kindness, compassion, encouragement, and service to others.",
            ].map((statement, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blush-soft text-rose">
                  <Check size={16} />
                </span>
                <p className="text-base leading-relaxed text-foreground/80">{statement}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-blush bg-blush-tint p-7 text-center">
            <p className="text-lg leading-relaxed text-plum">
              As a ladies ministry, we seek to glorify God, encourage women in their walk with Christ,
              support one another in love, and faithfully share the hope of the Gospel with the world.
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
