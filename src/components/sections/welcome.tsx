import Image from "next/image";
import { Container } from "@/components/ui/container";
import { getSiteSettings } from "@/sanity/queries";

export async function Welcome() {
  const settings = await getSiteSettings();
  const founderPhoto = settings.founderPhotoUrl ?? "/images/founder.jpeg";
  const founderName = settings.founderName ?? "Toy";

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-deep">
            Our Heart
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-plum sm:text-5xl" style={{fontFamily:"var(--font-heading)"}}>
            A safe place to be real about faith
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
            <p>
              Ladies 4 Jesus began with a simple belief: every woman&apos;s
              story matters, and God is still writing them. Whether you arrive
              full of faith or full of questions, you are welcome here.
            </p>
            <p>
              This is a community where we encourage one another &mdash; sharing the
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
            {founderName}
          </p>
          <p className="text-sm text-muted">Founder, Ladies 4 Jesus</p>
        </div>

        <div className="reveal relative">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blush/40 to-gold-soft/30 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] shadow-2xl shadow-rose/15">
            <div className="relative h-[480px] w-full">
              <Image
                src={founderPhoto}
                alt={`${founderName}, Founder of Ladies 4 Jesus`}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/25 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <blockquote className="font-display text-2xl italic leading-snug text-white sm:text-3xl">
                &ldquo;I can do all things through Christ who strengthens me.&rdquo;
              </blockquote>
              <p className="mt-4 text-sm font-medium uppercase tracking-[0.18em] text-white/70">
                Philippians 4:13
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
