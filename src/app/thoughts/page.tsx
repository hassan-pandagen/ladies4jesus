import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { BookOpen } from "lucide-react";

const placeholderDevotionals = [
  {
    title: "When God is Silent",
    scripture: "Psalm 46:10",
    excerpt: "Sometimes the silence of God feels louder than any storm. But stillness is not absence — it is invitation...",
    date: "June 10, 2026",
    image: "/images/card-thoughts.jpeg",
  },
  {
    title: "You Are Enough, Because He Is",
    scripture: "Philippians 4:13",
    excerpt: "The lie that you are not enough is one of the enemy's oldest weapons. Here is what God says instead...",
    date: "June 5, 2026",
    image: "/images/botanical.jpeg",
  },
  {
    title: "Grace for the Messy Middle",
    scripture: "Romans 8:28",
    excerpt: "We want to jump from problem to promise, but God often does His best work in the in-between...",
    date: "May 29, 2026",
    image: "/images/cta-texture.jpeg",
  },
  {
    title: "Trusting God With Your Children",
    scripture: "Proverbs 22:6",
    excerpt: "As mothers we pour everything into our children. But there comes a moment when we must place them in His hands...",
    date: "May 22, 2026",
    image: "/images/card-stories.jpeg",
  },
  {
    title: "The Power of a Praying Woman",
    scripture: "James 5:16",
    excerpt: "Prayer is not our last resort. It is our first response. Here is how to build a prayer life that actually changes things...",
    date: "May 15, 2026",
    image: "/images/card-gotjesus.png",
  },
  {
    title: "Finding Peace in the Chaos",
    scripture: "John 14:27",
    excerpt: "Life rarely slows down long enough for us to catch our breath. But the peace Jesus offers is not dependent on circumstances...",
    date: "May 8, 2026",
    image: "/images/card-thoughts.jpeg",
  },
];

export default function ThoughtsPage() {
  return (
    <>
      <PageHero
        title="Thoughts to Ponder"
        subtitle="Short devotionals and encouragement to carry you through your day."
        image="/images/card-thoughts.jpeg"
      />

      <Container className="py-16 sm:py-20">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            Latest Devotionals
          </h2>
          <p className="mt-2 text-foreground/70">Fresh encouragement, rooted in scripture</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {placeholderDevotionals.map((d) => (
            <article key={d.title} className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-sm transition-shadow hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={d.image} alt={d.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-2 text-xs text-foreground/50">
                  <BookOpen size={12} />
                  <span>{d.scripture}</span>
                  <span>&middot;</span>
                  <span>{d.date}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                  {d.title}
                </h3>
                <p className="flex-1 text-sm text-foreground/70 leading-relaxed">{d.excerpt}</p>
                <span className="mt-4 text-sm font-medium text-rose/50 italic">
                  Full post coming soon
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </>
  );
}
