"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navItems } from "@/lib/site";
import { usePagePath } from "@/lib/use-page-path";
import { cn } from "@/lib/utils";

export function SiteHeader({ logoUrl }: { logoUrl?: string | null }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePagePath();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scroll-aware: header condenses + gains a frosted background after scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: close on Escape (returning focus to the toggle, so keyboard
  // users are not left on a hidden link) + lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/70 bg-background/80 shadow-[0_4px_24px_-12px_rgba(74,47,60,0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-background/50 backdrop-blur-md",
        // When the mobile menu is open, make the bar solid and drop the blur.
        // The blur is a CSS filter that would otherwise trap the fixed backdrop
        // inside the header, showing it as a grey strip above the menu.
        open && "border-border/70 bg-background shadow-sm backdrop-blur-none"
      )}
    >
      <Container
        className={cn(
          "relative flex items-center justify-between transition-all duration-300",
          scrolled ? "h-16" : "h-20"
        )}
      >
        {/* Spacer (mobile only) to balance the right-side toggle so the logo centers */}
        <span aria-hidden className="h-11 w-11 lg:hidden" />

        {/* CENTER — logo + nav as one centered group */}
        <div className="flex items-center gap-3 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <Link
            href="/"
            aria-label="Ladies 4 Jesus — home"
            className="flex shrink-0 items-center rounded-full transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
          >
            <Logo logoUrl={logoUrl} />
          </Link>

          {/* Desktop bar keeps the primary 7; Blog lives in the footer, the
              mobile menu, and the homepage news block to avoid crowding here. */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.filter((item) => item.href !== "/blog").map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-4 py-2 text-[0.925rem] font-medium tracking-tight transition-colors duration-200",
                    active
                      ? "text-rose-deep"
                      : "text-foreground/70 hover:bg-blush-tint hover:text-plum"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-rose"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* RIGHT — CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2 lg:ml-auto">
          <Button href="/stories/submit" size="md" className="hidden lg:inline-flex">
            Share Your Story
          </Button>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-plum transition-colors hover:bg-blush-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep lg:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div id="mobile-menu" className={cn("lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")}>
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => {
            setOpen(false);
            toggleRef.current?.focus();
          }}
          className={cn(
            // Start the backdrop at the header's actual bottom (which changes
            // height with scroll) so there's no gap between header and menu.
            "fixed inset-0 z-40 bg-plum/20 backdrop-blur-sm transition-opacity duration-300",
            scrolled ? "top-16" : "top-20",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            // Cap the panel to the space under the header and let the links
            // scroll inside it, so the "Share Your Story" button below stays
            // visible on every device (iPhone, Samsung, Android), tall or short.
            "absolute inset-x-0 top-full z-50 flex max-h-[calc(100dvh-5rem)] flex-col border-b border-border bg-background shadow-xl transition-all duration-300",
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          )}
        >
          <Container className="flex min-h-0 flex-1 flex-col py-3">
            <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col">
            <ul className="min-h-0 flex-1 divide-y divide-border/60 overflow-y-auto overscroll-contain">
              {/* Explicit Home link — the logo also returns home, but that
                  isn't obvious to visitors, so give the menu a clear way back. */}
              <li>
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  aria-current={pathname === "/" ? "page" : undefined}
                  className={cn(
                    "flex flex-col gap-0.5 py-3 transition-colors",
                    pathname === "/" ? "text-rose-deep" : "text-plum hover:text-rose-deep"
                  )}
                >
                  <span className="text-lg font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
                    Home
                  </span>
                  <span className="text-sm text-foreground/75">Back to the main page</span>
                </Link>
              </li>
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex flex-col gap-0.5 py-3 transition-colors",
                        active ? "text-rose-deep" : "text-plum hover:text-rose-deep"
                      )}
                    >
                      <span className="text-lg font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
                        {item.label}
                      </span>
                      {item.description && (
                        <span className="text-sm text-foreground/75">{item.description}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            </nav>
            <Button href="/stories/submit" size="lg" className="mt-3 w-full shrink-0">
              Share Your Story
            </Button>
          </Container>
        </div>
      </div>
    </header>
  );
}
