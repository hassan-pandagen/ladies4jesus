import Image from "next/image";
import { Container } from "./container";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt?: string;
};

export function PageHero({ title, subtitle, image, imageAlt = "" }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image src={image} alt={imageAlt} fill className="object-cover object-center" sizes="100vw" priority />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/80" />
      </div>
      <Container className="text-center">
        <h1
          className="text-4xl font-semibold text-plum sm:text-5xl md:text-6xl"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80">{subtitle}</p>
        )}
      </Container>
    </section>
  );
}
