import { Sparkles, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const pills = ["Devotionals", "Testimonies", "Honest Q&A", "A place to belong"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Full-bleed hero image */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/hero.jpeg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        {/* Base wash — ensures all text is readable */}
        <div className="absolute inset-0 bg-background/60" />
        {/* Left reinforcement for text column */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/30 to-transparent" />
        {/* Bottom fade into next section */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
      </div>

      <Container className="relative flex flex-col items-center pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
        <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-rose/25 bg-card/70 px-4 py-1.5 text-sm font-medium text-rose-deep shadow-sm backdrop-blur">
          <Sparkles size={16} /> Welcome, sister in Christ
        </span>

        <h1 className="animate-fade-up delay-1 mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.05] text-plum sm:text-6xl md:text-7xl" style={{fontFamily:"var(--font-heading)"}}>
          Come as you are.{" "}
          <span className="text-rose-deep">Leave encouraged.</span>
        </h1>

        <p className="animate-fade-up delay-2 mt-6 max-w-2xl text-pretty text-lg text-foreground/80 sm:text-xl">
          {siteConfig.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <Button href="#stories" size="lg" className="w-full sm:w-auto">
            Share Your Story <ArrowRight size={20} />
          </Button>
          <Button
            href="#thoughts"
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Read Devotionals
          </Button>
        </div>

        <div className="animate-fade-up delay-4 mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full bg-card/60 px-6 py-2.5 text-sm font-medium text-foreground/80 backdrop-blur-sm">
          {pills.map((pill, i) => (
            <span key={pill} className="inline-flex items-center gap-4">
              {i > 0 && (
                <span
                  aria-hidden
                  className="h-1 w-1 rounded-full bg-rose/50"
                />
              )}
              {pill}
            </span>
          ))}
        </div>

        <p className="animate-fade-in delay-5 mt-10 rounded-2xl bg-card/60 px-6 py-4 font-display text-2xl italic text-plum backdrop-blur-sm">
          &ldquo;Be still, and know that I am God.&rdquo;{" "}
          <span className="not-italic text-rose-deep">&mdash; Psalm 46:10</span>
        </p>

        {/* Community photo preview strip */}
        <div className="animate-fade-in delay-5 mt-10 grid w-full max-w-2xl grid-cols-3 gap-3">
          {[
            { src: "/images/card-stories.jpeg", alt: "Stories" },
            { src: "/images/card-thoughts.jpeg", alt: "Devotionals" },
            { src: "/images/card-gotjesus.png", alt: "Got Jesus?" },
          ].map(({ src, alt }) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
              <Image src={src} alt={alt} fill className="object-cover" sizes="(min-width: 640px) 220px, 33vw" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
