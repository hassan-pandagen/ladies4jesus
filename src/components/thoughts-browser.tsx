"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, CalendarDays } from "lucide-react";
import { SearchBox } from "@/components/ui/search-box";

export type ThoughtItem = {
  _id: string;
  slug: string | null;
  title: string;
  scripture: string | null;
  category: string | null;
  excerpt: string;
  date: string | null; // ISO
  imageUrl: string | null;
  imageAlt: string | null;
};

const ALL = "All";

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function ThoughtsBrowser({ items }: { items: ThoughtItem[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(ALL);
  const resultsRef = useRef<HTMLDivElement>(null);
  const q = query.trim();

  const scrollToResults = () =>
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => i.category && set.add(i.category));
    return [ALL, ...Array.from(set).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      const matchesCat = active === ALL || i.category === active;
      const matchesQuery =
        !q ||
        i.title.toLowerCase().includes(q) ||
        i.excerpt.toLowerCase().includes(q) ||
        (i.scripture ?? "").toLowerCase().includes(q) ||
        (i.category ?? "").toLowerCase().includes(q) ||
        formatDate(i.date).toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, query, active]);

  return (
    <div>
      {/* Search */}
      <div className="mx-auto mb-8 max-w-xl">
        <SearchBox
          value={query}
          onChange={setQuery}
          placeholder="Search by title, topic, date, or scripture..."
          ariaLabel="Search devotionals"
          onSubmit={scrollToResults}
        />
      </div>

      {/* Topic / Category filter */}
      {categories.length > 1 && (
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active === cat
                  ? "border-rose-deep bg-rose-deep text-white"
                  : "border-border bg-card text-foreground/70 hover:border-rose/40 hover:text-rose-deep"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {q && items.length > 0 && (
        <p className="mb-8 text-center text-sm text-foreground/75">
          {filtered.length} {filtered.length === 1 ? "result" : "results"} for &ldquo;{q}&rdquo;
        </p>
      )}

      <div ref={resultsRef} className="grid scroll-mt-24 gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
        {/* Cards */}
        <div>
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
              <p className="text-lg font-medium text-plum">No devotionals have been posted yet.</p>
              <p className="mt-2 text-foreground/75">Fresh encouragement is on the way — check back soon.</p>
            </div>
          ) : filtered.length === 0 ? (
            <p className="py-12 text-center text-foreground/75">
              No devotionals match your search.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2">
              {filtered.map((d) => (
                <Link
                  key={d._id}
                  href={`/thoughts/${d.slug || d._id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
                >
                  {d.imageUrl && (
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={d.imageUrl}
                        alt={d.imageAlt || d.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-foreground/75">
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
                    <span className="mt-4 text-sm font-medium text-rose-deep group-hover:underline">
                      Read the full devotion →
                    </span>
                  </div>
                </Link>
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
                    <span className="block text-xs text-foreground/75">{formatDate(d.date)}</span>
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
