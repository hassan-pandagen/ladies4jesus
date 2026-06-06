import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const pills = ["Devotionals", "Testimonies", "Honest Q&A", "A place to belong"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Soft & Sacred decorative background — all CSS, no images required */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blush-tint via-background to-background"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="float-slow absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blush/45 blur-3xl" />
        <div className="float-slow delay-3 absolute -right-24 top-24 h-80 w-80 rounded-full bg-gold-soft/40 blur-3xl" />
        <div className="absolute left-1/2 top-8 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-rose/10 blur-3xl" />
      </div>

      <Container className="relative flex flex-col items-center pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
        <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-rose/25 bg-card/70 px-4 py-1.5 text-sm font-medium text-rose-deep shadow-sm backdrop-blur">
          <Sparkles size={16} /> Welcome, sister in Christ
        </span>

        <h1 className="animate-fade-up delay-1 mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.05] text-plum sm:text-6xl md:text-7xl">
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

        <div className="animate-fade-up delay-4 mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted">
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

        <p className="animate-fade-in delay-5 mt-12 font-display text-2xl italic text-plum/80">
          “Be still, and know that I am God.”{" "}
          <span className="not-italic text-rose-deep">— Psalm 46:10</span>
        </p>
      </Container>
    </section>
  );
}
