import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact-form";
import { getSiteSettings } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description:
    "Have a question, prayer request, or word of encouragement? Reach out to the Ladies 4 Jesus community — we'd love to hear from you.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero
        eyebrow="We're here for you"
        title="Get in Touch"
        subtitle="Have a question, a prayer request, or just want to say hello? We would love to hear from you."
        image={settings.sectionImageUrls?.contact ?? "/images/banner-contact.png"}
        banner={settings.sectionBanners?.contact}
      />

      <Container className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">

          {/* Contact info */}
          <div>
            <h2 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              We&apos;re here for you
            </h2>
            <p className="mt-3 text-foreground/75 leading-relaxed">
              Whether you have a faith question, want to submit your testimony, or just need someone to pray with you — reach out. No question is too small, no burden too heavy.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-plum">Questions &amp; comments</p>
                <a href="mailto:admin@ladies4jesus.com" className="mt-1 text-rose-deep hover:underline">
                  admin@ladies4jesus.com
                </a>
                <p className="mt-1 text-sm text-foreground/70">For general questions, prayer requests, and comments.</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-plum">Report a post or comment</p>
                <a href="mailto:reportpost@ladies4jesus.com" className="mt-1 text-rose-deep hover:underline">
                  reportpost@ladies4jesus.com
                </a>
                <p className="mt-1 text-sm text-foreground/70">To report a story or comment to the administrator.</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-plum">Response time</p>
                <p className="mt-1 text-sm text-foreground/70">Messages will be answered at the earliest convenience.</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-plum">Submit a story</p>
                <p className="mt-1 text-sm text-foreground/70">
                  Want to share your testimony?{" "}
                  <Link href="/stories/submit" className="text-rose-deep underline underline-offset-2 hover:text-rose-darker">
                    Click here to submit
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <ContactForm />

        </div>
      </Container>
    </>
  );
}
