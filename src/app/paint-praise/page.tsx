import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Palette, BookOpen, Users, MapPin } from "lucide-react";
import { getPageBySlug } from "@/sanity/queries";

export const revalidate = 60;

const features = [
  {
    icon: Palette,
    title: "Create together",
    body: "Everyone paints the same guided piece to take home — no experience needed. Think “paint & sip,” but centered on Jesus (and no drinks — just praise).",
  },
  {
    icon: BookOpen,
    title: "Devotional & testimony",
    body: "Each gathering includes a short devotional and a testimony — a time to be encouraged in the Word and hear what God has done.",
  },
  {
    icon: Users,
    title: "Small & personal",
    body: "Groups are kept intimate — limited to 20 ladies — so there's room for real connection and conversation.",
  },
];

export default async function PaintAndPraisePage() {
  // Optional: a "Page" with slug "paint-praise" in the Studio can override the
  // banner image once a real Paint & Praise photo is available.
  const page = await getPageBySlug("paint-praise");

  return (
    <>
      <PageHero
        eyebrow="Create & Worship"
        title="Paint & Praise"
        subtitle="A time for ladies to create, worship, and be encouraged together."
        image={page?.imageUrl || "/images/botanical.jpeg"}
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            What is Paint &amp; Praise?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/75">
            Paint &amp; Praise brings ladies groups together to create a painting while sharing in a
            devotional and testimony. It&apos;s a relaxed, joyful time of worship and encouragement —
            no artistic experience required.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush-soft text-rose-deep">
                <Icon size={24} />
              </span>
              <h3 className="text-xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-foreground/75">{body}</p>
            </div>
          ))}
        </div>

        {/* Location + invitation */}
        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-blush bg-blush-tint p-8 text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-rose-deep shadow-sm">
            <MapPin size={20} />
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
            Available near Chattanooga, TN
          </h3>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-foreground/75">
            Paint &amp; Praise is offered to local ladies groups within about two hours of
            Chattanooga, Tennessee. Have a group that would love to host one? We&apos;d be delighted
            to bring it to you.
          </p>
          <Button href="/contact" size="lg" className="mt-6">
            Inquire About Hosting
          </Button>
        </div>
      </Container>
    </>
  );
}
