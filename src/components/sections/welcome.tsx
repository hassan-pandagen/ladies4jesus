import { Heart } from "lucide-react";
import { Container } from "@/components/ui/container";

export function Welcome() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-deep">
            Our Heart
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-plum sm:text-5xl">
            A safe place to be real about faith
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
            <p>
              Ladies 4 Jesus began with a simple belief: every woman&apos;s
              story matters, and God is still writing them. Whether you arrive
              full of faith or full of questions, you are welcome here.
            </p>
            <p>
              This is a community where we encourage one another — sharing the
              real moments where Jesus met us, lifting each other in prayer, and
              remembering that we are never walking alone.
            </p>
            <p>
              You don&apos;t need fancy words or a perfect testimony. You just
              need a willing heart.
            </p>
          </div>
          <p className="mt-8 font-display text-2xl text-plum">With love,</p>
          <p className="font-display text-3xl font-semibold text-rose-deep">
            Toy
          </p>
          <p className="text-sm text-muted">Founder, Ladies 4 Jesus</p>
        </div>

        {/* Decorative verse card — a founder photo can join or replace this later */}
        <div className="reveal relative">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blush/40 to-gold-soft/30 blur-2xl"
          />
          <figure className="rounded-[1.75rem] border border-border bg-card p-9 shadow-xl shadow-rose/5">
            <Heart className="text-rose" size={32} />
            <blockquote className="mt-5 font-display text-3xl leading-snug text-plum sm:text-[2.2rem]">
              “I can do all things through Christ who strengthens me.”
            </blockquote>
            <figcaption className="mt-5 text-sm font-medium uppercase tracking-[0.18em] text-rose-deep">
              Philippians 4:13
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
