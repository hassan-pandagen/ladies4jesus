"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Search, ChevronDown } from "lucide-react";

export type QAItem = {
  _id: string;
  question: string;
  answer: string;
  category: string | null;
  answeredBy: string | null;
};

const ALL = "All";

export function QABrowser({ items }: { items: QAItem[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(ALL);
  const [openId, setOpenId] = useState<string | null>(null);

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
        i.question.toLowerCase().includes(q) ||
        i.answer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, query, active]);

  return (
    <div>
      {/* Search */}
      <div className="mx-auto mb-8 max-w-xl">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions and answers..."
            aria-label="Search questions and answers"
            className="w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
      </div>

      {/* Category filter (Table of Contents by topic) */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              active === cat
                ? "border-rose bg-rose text-white"
                : "border-border bg-card text-foreground/70 hover:border-rose/40 hover:text-rose-deep"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="mx-auto max-w-3xl space-y-4">
        {filtered.length === 0 && (
          <p className="py-12 text-center text-foreground/60">
            No questions match your search. Try a different word or category.
          </p>
        )}

        {filtered.map((item) => {
          const open = openId === item._id;
          return (
            <div key={item._id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item._id)}
                aria-expanded={open}
                className="flex w-full items-start gap-3 p-6 text-left"
              >
                <MessageCircle size={20} className="mt-0.5 shrink-0 text-rose" />
                <span className="flex-1">
                  {item.category && (
                    <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-rose">
                      {item.category}
                    </span>
                  )}
                  <span className="text-lg font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  size={20}
                  className={`mt-1 shrink-0 text-foreground/40 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && (
                <div className="px-6 pb-6 pl-14">
                  <p className="whitespace-pre-line text-foreground/75 leading-relaxed">{item.answer}</p>
                  {item.answeredBy && (
                    <p className="mt-3 text-sm italic text-foreground/50">&mdash; {item.answeredBy}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
