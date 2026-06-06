"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  // Close on Escape + lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-4">
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
          aria-label="Ladies 4 Jesus — home"
        >
          <Logo />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-[0.98rem] font-medium text-foreground/80 transition-colors hover:text-rose-deep"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-rose transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="#stories" size="md" className="hidden sm:inline-flex">
            Share Your Story
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-plum transition-colors hover:bg-blush-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep lg:hidden"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </Container>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        {/* backdrop */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className={cn(
            "fixed inset-0 top-20 z-40 bg-plum/20 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "absolute inset-x-0 top-full z-50 origin-top border-b border-border bg-background shadow-xl transition-all duration-300",
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0",
          )}
        >
          <Container className="py-5">
            <ul className="flex flex-col divide-y divide-border/70">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex flex-col gap-0.5 py-3.5 transition-colors hover:text-rose-deep"
                  >
                    <span className="font-display text-xl font-semibold text-plum">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="text-sm text-muted">
                        {item.description}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <Button href="#stories" size="lg" className="mt-5 w-full">
              Share Your Story
            </Button>
          </Container>
        </div>
      </div>
    </header>
  );
}
