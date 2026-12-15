import { Mail } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { navItems, siteConfig } from "@/lib/site";

const socials = [
  {
    label: "Facebook",
    href: "#",
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z",
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-blush-tint/60">
      {/* Closing verse */}
      <div className="border-b border-border/70">
        <Container className="py-12 text-center">
          <p className="mx-auto max-w-2xl font-display text-2xl leading-snug text-plum sm:text-3xl">
            &ldquo;She is clothed with strength and dignity, and she laughs without
            fear of the future.&rdquo;
          </p>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-rose-deep">
            Proverbs 31:25
          </p>
        </Container>
      </div>

      <Container className="grid gap-10 py-14 md:grid-cols-12">
        {/* Brand + contact */}
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-base leading-relaxed text-foreground/75">
            {siteConfig.tagline}
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-medium text-plum shadow-sm ring-1 ring-border transition-colors hover:text-rose-deep hover:ring-rose/40"
          >
            <Mail size={18} className="text-rose-deep" />
            {siteConfig.email}
          </a>
          <div className="mt-6 flex items-center gap-3">
            {socials.map(({ label, href, path }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-card text-rose-deep shadow-sm ring-1 ring-border transition-all hover:-translate-y-0.5 hover:bg-rose-deep hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5">
                  <path d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <nav aria-label="Footer" className="md:col-span-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-deep">
            Explore
          </h2>
          <ul className="mt-4 space-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-base text-foreground/80 transition-colors hover:text-rose-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Invitation */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-deep">
            Join Us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/75">
            Have a story of hope? Share how Jesus has worked in your life and
            encourage someone today.
          </p>
          <Link
            href="/stories/submit"
            className="mt-4 inline-block font-medium text-rose-deep underline-offset-4 hover:underline"
          >
            Share your testimony &rarr;
          </Link>
        </div>
      </Container>

      <div className="border-t border-border/70">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-sm text-foreground/75 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. Made with love and prayer.</p>
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-4">
            <p>To God be the glory.</p>
            {/* External agency credit — nofollow so this site-wide outbound link
                isn't treated as a link scheme by Google. */}
            <p>
              Designed &amp; developed by{" "}
              <a
                href="https://www.pandacodegen.com/work/ladies-4-jesus"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="font-medium text-foreground/80 underline-offset-4 transition-colors hover:text-rose-deep hover:underline"
              >
                PandaCodeGen
              </a>
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
