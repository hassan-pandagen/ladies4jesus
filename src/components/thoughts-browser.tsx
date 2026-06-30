"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { BookOpen, Search, CalendarDays } from "lucide-react";

export type ThoughtItem = {
  _id: string;
  title: string;
  scripture: string | null;
  excerpt: string;
  date: string | null; // ISO
  imageUrl: string | null;
};

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function ThoughtsBrowser({ items }: { items: ThoughtItem[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.excerpt.toLowerCase().includes(q) ||
        (i.scripture ?? "").toLowerCase().includes(q) ||
        formatDate(i.date).toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <div>
      {/* Search */}
      <div className="mx-auto mb-12 max-w-xl">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, date, or scripture..."
            aria-label="Search devotionals"
            className="w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
        {/* Cards */}
        <div>
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-foreground/60">
              No devotionals match your search.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2">
              {filtered.map((d) => (
                <article
                  key={d._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
                >
                  {d.imageUrl && (
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={d.imageUrl}
                        alt={d.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-foreground/50">
                      {d.scripture && (
                        <>
                          <BookOpen size={12} />
                          <span>{d.scripture}</span>
                        </>
                      )}
                      {d.date && (
                        <>
                          {d.scripture && <span>&middot;</span>}
                          <span>{formatDate(d.date)}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                      {d.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-foreground/70">
                      {d.excerpt.length > 160 ? `${d.excerpt.slice(0, 160)}…` : d.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Table of Contents — chronological by date + title */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-blush-tint/40 p-6">
            <h2
              className="mb-4 flex items-center gap-2 text-lg font-semibold text-plum"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <CalendarDays size={18} className="text-rose" />
              Table of Contents
            </h2>
            <ol className="space-y-3">
              {filtered.map((d) => (
                <li key={d._id} className="border-b border-border/60 pb-3 last:border-0 last:pb-0">
                  {d.date && (
                    <span className="block text-xs text-foreground/50">{formatDate(d.date)}</span>
                  )}
                  <span className="text-sm font-medium text-plum">{d.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
