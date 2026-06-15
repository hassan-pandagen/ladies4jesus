import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="Have a question, a prayer request, or just want to say hello? We would love to hear from you."
        image="/images/botanical.jpeg"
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
                <p className="text-sm font-semibold text-plum">Email us</p>
                <a href="mailto:question@ladies4jesus.com" className="mt-1 text-rose-deep hover:underline">
                  question@ladies4jesus.com
                </a>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-plum">Response time</p>
                <p className="mt-1 text-sm text-foreground/70">We aim to reply within 2&ndash;3 business days.</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-plum">Submit a story</p>
                <p className="mt-1 text-sm text-foreground/70">
                  Want to share your testimony?{" "}
                  <a href="/stories/submit" className="text-rose-deep hover:underline">
                    Click here to submit
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h3 className="mb-6 text-xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              Send a message
            </h3>
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-plum">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Jane Smith"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-plum">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="jane@example.com"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                />
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-plum">
                  Subject
                </label>
                <select
                  id="subject"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                >
                  <option value="">Select a subject</option>
                  <option>General message</option>
                  <option>Prayer request</option>
                  <option>Faith question</option>
                  <option>Submit a testimony</option>
                  <option>Something else</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-plum">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Type your message here..."
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-rose py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-deep hover:shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </Container>
    </>
  );
}
