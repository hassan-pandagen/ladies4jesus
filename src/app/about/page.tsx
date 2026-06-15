import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Ladies 4 Jesus"
        subtitle="A community born from one woman's desire to encourage other women through faith."
        image="/images/hero.jpeg"
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
          {/* Founder image */}
          <div className="relative aspect-[3/4] w-full max-w-sm mx-auto overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/founder.jpeg"
              alt="Founder of Ladies 4 Jesus"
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
                Ladies 4 Jesus was founded by Toy, a woman of faith who knew firsthand how powerful it can be when women share their stories honestly — the struggles, the breakthroughs, and everything in between.
              </p>
              <p>
                After years of seeing women carry their burdens alone, Toy felt called to create a space where no woman would feel like she had to have it all together to belong. A place built on grace, truth, and real community.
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

        {/* Values */}
        <div className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-center text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            What we believe
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Grace First", body: "We believe every woman deserves a space free from judgment — where she can come as she is and encounter a God who loves her anyway." },
              { title: "Scripture Rooted", body: "Every devotional, answer, and word of encouragement on this site is grounded in the truth of God's Word." },
              { title: "Community Matters", body: "We were not designed to walk this journey alone. Together, women grow stronger in faith and more confident in who God made them to be." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
                <h3 className="mb-3 text-xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                  {v.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
