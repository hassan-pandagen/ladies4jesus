import {
  HeartHandshake,
  BookOpen,
  HelpCircle,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";

type Feature = {
  id: string;
  title: string;
  desc: string;
  Icon: LucideIcon;
  cta: string;
};

const features: Feature[] = [
  {
    id: "stories",
    title: "Stories & Testimonies",
    desc: "Real accounts of how Jesus has changed everyday lives. Be encouraged — and share your own.",
    Icon: HeartHandshake,
    cta: "Read & share stories",
  },
  {
    id: "thoughts",
    title: "Thoughts to Ponder",
    desc: "Short devotionals and gentle encouragement to carry with you through the week.",
    Icon: BookOpen,
    cta: "Explore devotionals",
  },
  {
    id: "questions",
    title: "Questions & Answers",
    desc: "Wondering about faith, the Bible, or life? Ask honestly and find Bible-based answers.",
    Icon: HelpCircle,
    cta: "Browse Q&A",
  },
  {
    id: "got-jesus",
    title: "Got Jesus?",
    desc: "Curious what a relationship with Jesus really means? Start here — no pressure, just hope.",
    Icon: Sparkles,
    cta: "Start here",
  },
];

export function Featured() {
  return (
    <section className="relative py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-blush-tint/40"
      />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-deep">
            Where to begin
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-plum sm:text-5xl">
            Find your place in the community
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            However you arrived here today, there is a place for you to be
            encouraged.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {features.map(({ id, title, desc, Icon, cta }) => (
            <article
              key={id}
              id={id}
              className="reveal group scroll-mt-24 rounded-[1.5rem] border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose/30 hover:shadow-xl hover:shadow-rose/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush-soft text-rose-deep transition-colors duration-300 group-hover:bg-rose-deep group-hover:text-white">
                <Icon size={28} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-plum">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {desc}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-medium text-rose-deep">
                {cta}
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
