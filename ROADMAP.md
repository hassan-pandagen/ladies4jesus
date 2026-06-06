# Ladies 4 Jesus — Project Roadmap

Custom-coded **Next.js 16** website for the Ladies 4 Jesus ministry.
Design direction: **Soft & Sacred** (blush/rose · warm cream · soft gold ·
elegant serif + clean readable sans). Built mobile-first and accessible for an
older audience (18px base text, AA contrast, large tap targets, reduced-motion
aware).

We build **one phase at a time**. Each box gets checked as it's completed and
approved.

---

## ▶ Phase 0 — Foundation ✅ DONE
- [x] Scaffold Next.js 16 + TypeScript + Tailwind v4
- [x] Soft & Sacred design tokens + global styles (`src/app/globals.css`)
- [x] Fonts: Cormorant Garamond (display) + Inter (body) via `next/font`
- [x] Accessibility baseline (skip link, focus rings, reduced-motion)
- [x] Lean UI primitives — Button, Container, Logo (no heavy UI libs)

## ▶ Phase 1 — Homepage ✅ DONE — *awaiting client sign-off*
- [x] Header / nav (logo, desktop menu, accessible mobile menu, CTA)
- [x] Hero (gradient art, mission/tagline, scripture, CTAs)
- [x] Welcome / "Our Heart" + founder note + verse card
- [x] Featured cards (Stories · Thoughts to Ponder · Q&A · Got Jesus?)
- [x] "Share Your Story" call-to-action band
- [x] Footer (closing verse, contact email, socials, explore links)
- [x] Responsive (desktop / tablet / mobile) + production build verified
- [ ] **Deploy Vercel preview link → client reviews & approves look/feel** ⏳

---

## ▷ Phase 2 — Content pages + Sanity CMS *(after homepage approval)*
- [ ] Provision Sanity project/dataset; schemas (Devotional, Page, Founder, SiteSettings)
- [ ] About Us (migrate Statement of Faith verbatim + founder bio/photo)
- [ ] Got Jesus? page · Contact page
- [ ] Thoughts to Ponder: list + article pages, newest-first, TOC, topics, search
- [ ] Sanity Studio so the ministry can edit content

## ▷ Phase 3 — Stories / Testimonies + Supabase
- [ ] Supabase tables, admin auth, media storage
- [ ] Submission form (written + video link)
- [ ] Moderation queue (approve/reject), published archive, search
- [ ] Comments (toggle per story), moderation, reporting
- [ ] *Decide: anonymous + moderation vs. accounts; video link vs. upload*

## ▷ Phase 4 — Questions & Answers
- [ ] Question submission · admin answers · recent/topics/TOC/search/archive

## ▷ Phase 5 — Admin panel
- [ ] Secure login · unified moderation dashboard · publish/edit/delete
- [ ] Email notifications (new submissions / approvals)

## ▷ Phase 6 — Launch
- [ ] A11y + performance + SEO pass · sitemap/robots · analytics
- [ ] Migrate DNS from WordPress → Vercel (keep old site live until cutover)

---

## Content needed from the client (homepage)
- Logo — highest-res available (PNG transparent / SVG). Current placeholder is a custom emblem.
- 1 hero image (warm, faith-themed) — optional; gradient art ships fine without it.
- Mission/welcome paragraph, a featured verse, founder's name + one line (optional).

## Run it locally
```bash
cd C:\Users\hassa\ladies4jesus
npm install      # already done once
npm run dev      # → http://localhost:3000
npm run build    # production build
```
