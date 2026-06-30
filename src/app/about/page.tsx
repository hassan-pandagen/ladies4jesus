import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSiteSettings } from "@/sanity/queries";

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const founderPhoto = settings.founderPhotoUrl ?? "/images/founder.jpeg";
  const founderName = settings.founderName ?? "Toy";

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
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
          {/* Founder image */}
          <div className="relative aspect-[3/4] w-full max-w-sm mx-auto overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={founderPhoto}
              alt={`${founderName}, Founder of Ladies 4 Jesus`}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/60 via-plum/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <blockquote className="font-display text-lg italic text-white leading-snug">
                &ldquo;I can do all things through Christ who strengthens me.&rdquo;
              </blockquote>
              <p className="mt-1 text-sm text-white/70">&mdash; Philippians 4:13</p>
            </div>
          </div>

          {/* Story */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-rose">Our Story</span>
            <h2 className="mt-3 text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              It started with a prayer and a passion
            </h2>
            <div className="mt-5 space-y-4 text-foreground/75 leading-relaxed">
              <p>
                Ladies 4 Jesus was founded by {founderName}, a woman of faith who knew firsthand how powerful it can be when women share their stories honestly — the struggles, the breakthroughs, and everything in between.
              </p>
              <p>
                After years of seeing women carry their burdens alone, {founderName} felt called to create a space where no woman would feel like she had to have it all together to belong. A place built on grace, truth, and real community.
              </p>
              <p>
                Today, Ladies 4 Jesus is a growing online ministry where women from all walks of life come to read devotionals, submit testimonies, ask hard faith questions, and most importantly — meet Jesus.
              </p>
            </div>
            <Button href="/stories" size="lg" className="mt-8">
              Read Our Stories
            </Button>
          </div>
        </div>

        {/* Statement of Faith */}
        <div className="mx-auto mt-20 max-w-4xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-rose">What we believe</span>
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
