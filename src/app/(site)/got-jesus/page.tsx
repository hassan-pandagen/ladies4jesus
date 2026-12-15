import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Heart, BookOpen, Users, Star, Sparkles } from "lucide-react";
import { getSiteSettings } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Got Jesus?",
  description:
    "Curious about faith or not sure if God is real? Learn what it means to have a relationship with Jesus — and how to say yes to Him today.",
  path: "/got-jesus",
});

const defaultSteps = [
  {
    icon: Heart,
    title: "God loves you",
    body: "No matter what you have done or where you have been — God loves you completely and unconditionally. \"For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.\" — John 3:16",
  },
  {
    icon: Star,
    title: "We all fall short",
    body: "Every one of us has sinned — made choices that separated us from God. \"For all have sinned and fall short of the glory of God.\" — Romans 3:23. But that is not the end of the story.",
  },
  {
    icon: BookOpen,
    title: "Jesus is the bridge",
    body: "Jesus came, lived a perfect life, died on the cross, and rose again — to pay for our sin and bridge the gap between us and God. \"Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.\" — John 14:6",
  },
  {
    icon: Users,
    title: "Say yes to Him",
    body: "Salvation is a gift you receive by faith. Confess with your mouth that Jesus is Lord and believe in your heart that God raised Him from the dead — and you will be saved. — Romans 10:9",
  },
];

export default async function GotJesusPage() {
  const settings = await getSiteSettings();

  // Toy can add / edit / reorder these boxes in the Studio (Site Settings →
  // Got Jesus? Steps). Until she does, the built-in steps are shown.
  const cmsSteps: { title: string; body: string }[] = settings.gotJesusSteps ?? [];
  const steps =
    cmsSteps.length > 0
      ? cmsSteps.map((s) => ({ icon: Sparkles, title: s.title, body: s.body }))
      : defaultSteps;

  return (
    <>
      <PageHero
        eyebrow="New here?"
        title="Got Jesus?"
        subtitle="Curious about faith? Not sure if God is real? You are in the right place."
        image={settings.sectionImageUrls?.gotJesus ?? "/images/banner-gotjesus.png"}
        banner={settings.sectionBanners?.gotJesus}
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            What does it mean to have Jesus?
          </h2>
          <p className="mt-4 text-foreground/75 leading-relaxed">
            It is not about being religious or having everything figured out. It is about a real relationship — with a God who knows you fully and loves you anyway.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush-soft text-rose">
                  <Icon size={20} />
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-rose-deep">Step {i + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                {title}
              </h3>
              <p className="text-sm text-foreground/75 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-2xl rounded-2xl bg-blush-tint border border-blush p-8 text-center">
          <h3 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            Ready to say yes to Jesus?
          </h3>
          <p className="mt-3 text-foreground/75 leading-relaxed">
            You can pray this simple prayer right now — God hears every word, even the whispered ones.
          </p>
          <blockquote className="mt-6 rounded-xl bg-card px-6 py-5 text-left text-plum italic leading-loose shadow-sm">
            &ldquo;Lord Jesus, I know I am a sinner. I believe You died for me and rose again. I ask You to forgive me and come into my life. I give You my heart. Be my Savior and my Lord. Amen.&rdquo;
          </blockquote>
          <p className="mt-5 text-sm text-foreground/75">
            If you just prayed that — welcome to the family. We would love to hear from you.
          </p>
          <Button href="/contact" size="lg" className="mt-6">
            Reach Out to Us
          </Button>
        </div>
      </Container>
    </>
  );
}
