import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getSiteSettings } from "@/sanity/queries";

export async function StoryCta() {
  const settings = await getSiteSettings();
  const ctaImage = settings.sectionImageUrls?.cta ?? "/images/cta-texture.jpeg";

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-plum via-rose-deep to-rose px-7 py-16 text-center shadow-xl sm:px-12 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <Image
              src={ctaImage}
              alt=""
              fill
              className="object-cover opacity-20 mix-blend-overlay"
              sizes="100vw"
            />
            <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-12 -right-8 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-4xl font-semibold text-white sm:text-5xl" style={{fontFamily:"var(--font-heading)"}}>
              Your story could be someone&apos;s reason to hold on
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/85">
              Somewhere, a woman needs to hear exactly what God has carried you
              through. Share your testimony and become an encouragement to a
              sister you may never meet.
            </p>
            <Link
              href="/stories/submit"
              className="mt-9 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-lg font-medium text-rose-deep shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Share Your Story <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
