import {
  HeartHandshake,
  BookOpen,
  HelpCircle,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getSiteSettings } from "@/sanity/queries";

type Feature = {
  href: string;
  title: string;
  desc: string;
  Icon: LucideIcon;
  cta: string;
  image: string;
  imageKey: string;
};

const features: Feature[] = [
  {
    href: "/stories",
    title: "Stories & Testimonies",
    desc: "Real accounts of how Jesus has changed everyday lives. Be encouraged — and share your own.",
    Icon: HeartHandshake,
    cta: "Read & share stories",
    image: "/images/card-stories.jpeg",
    imageKey: "stories",
  },
  {
    href: "/thoughts",
    title: "Thoughts to Ponder",
    desc: "Short devotionals and gentle encouragement to carry with you through the week.",
    Icon: BookOpen,
    cta: "Explore devotionals",
    image: "/images/card-thoughts.jpeg",
    imageKey: "thoughts",
  },
  {
    href: "/qa",
    title: "Questions & Answers",
    desc: "Wondering about faith, the Bible, or life? Ask honestly and find Bible-based answers.",
    Icon: HelpCircle,
    cta: "Browse Q&A",
    image: "/images/card-qa.png",
    imageKey: "qa",
  },
  {
    href: "/got-jesus",
    title: "Got Jesus?",
    desc: "Curious what a relationship with Jesus really means? Start here — no pressure, just hope.",
    Icon: Sparkles,
    cta: "Start here",
    image: "/images/card-gotjesus.png",
    imageKey: "gotJesus",
  },
];

export async function Featured() {
  const settings = await getSiteSettings();
  const banners = settings.sectionImageUrls ?? {};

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
          <h2 className="mt-3 text-4xl font-semibold text-plum sm:text-5xl" style={{fontFamily:"var(--font-heading)"}}>
            Find your place in the community
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            However you arrived here today, there is a place for you to be
            encouraged.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {features.map(({ href, title, desc, Icon, cta, image, imageKey }) => (
            <Link
              key={href}
              href={href}
              className="reveal group scroll-mt-24 overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose/30 hover:shadow-xl hover:shadow-rose/5"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={banners[imageKey] ?? image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-8">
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
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
