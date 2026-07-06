import { Container } from "@/components/ui/container";
import { getSiteSettings } from "@/sanity/queries";

export async function Welcome() {
  const settings = await getSiteSettings();
  const founderName = settings.founderName ?? "Toy";

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container className="max-w-3xl text-center">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-deep">
            Our Heart
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-plum sm:text-5xl" style={{fontFamily:"var(--font-heading)"}}>
            A safe place to be real about faith
          </h2>
          <div className="mt-6 space-y-5 text-left text-lg leading-relaxed text-foreground/85">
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
      </Container>
    </section>
  );
}
