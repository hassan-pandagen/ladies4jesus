# Ladies 4 Jesus

A faith-based community website for women — a warm, welcoming place to read and share **testimonies**, browse **devotionals**, ask and read **faith questions**, learn about **Paint & Praise** gatherings, and discover a relationship with Jesus.

**Live site:** https://www.ladies4jesus.com

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Content Model (Sanity)](#content-model-sanity)
- [Routes & Pages](#routes--pages)
- [Forms & Moderation](#forms--moderation)
- [Search](#search)
- [SEO](#seo)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Sanity Studio](#sanity-studio)
- [Deployment](#deployment)
- [Security](#security)
- [Conventions](#conventions)

---

## Overview

Ladies 4 Jesus is a **content-driven marketing + community site**. Visitors read
devotionals, testimonies, and Q&A; submit their own stories, questions, comments,
and contact messages; and view the Paint & Praise photo gallery. A non-technical
admin ("Toy") manages nearly all content through an embedded **Sanity Studio** — no
code deploys needed for day-to-day content.

The site is a single Next.js App Router application that serves both the **public
website** and the **CMS** (`/studio`) from the same codebase.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16.2.7](https://nextjs.org) (App Router, React Server Components) |
| Language | TypeScript, React 19.2 |
| Styling | Tailwind CSS v4 + custom design tokens (cream / blush / plum / rose palette) |
| Fonts | `next/font` — Inter (body), Playfair Display & Cormorant Garamond (headings) |
| CMS | [Sanity](https://www.sanity.io) v6, Studio embedded at `/studio` |
| Images | `next/image` + `@sanity/image-url` (focal-crop, WebP, CDN) |
| File uploads | [Vercel Blob](https://vercel.com/storage/blob) (video testimonies) |
| Hosting | Vercel |
| Testing | Vitest + Testing Library (unit), Playwright (e2e) |

## Features

- **CMS-managed content** — devotionals, testimonies, Q&A, pages, site settings, and
  the Paint & Praise page are all editable in Sanity Studio.
- **User submissions** — visitors can submit testimonies (with photo or video),
  questions, comments, contact messages, and content reports. All go into Sanity in a
  pending/moderated state and appear publicly only once approved.
- **Video testimonies** — direct upload to Vercel Blob, or embed a YouTube/Vimeo link.
- **Full-text search** — Stories, Devotionals, and Q&A each have a search box that
  filters by title **and** body text, with a result count and Amazon-style
  "submit → scroll to results" behavior.
- **Paint & Praise** — an info page plus a Studio-managed photo gallery (post ~6–8
  images, swappable anytime).
- **SEO** — per-page titles, descriptions, canonicals, Open Graph images,
  Organization + WebSite JSON-LD, `sitemap.xml`, and `robots.txt`.
- **Accessibility & performance** — colour contrast checked against the AA ratio
  (4.5:1), skip link, keyboard-operable menu, labelled forms with field-level errors,
  CMS checks for image descriptions and heading order, axe-core checks in CI
  (results and known gaps: [`docs/accessibility-checks.md`](./docs/accessibility-checks.md)),
  optimized/responsive images, image-CDN preconnect, and priority hints on the LCP image.
- **Hardened headers** — strict Content-Security-Policy and security headers
  (the Studio route is exempted from CSP so it can load its own assets).

## Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout: metadata, JSON-LD, fonts, header/footer
│   ├── page.tsx              # Home
│   ├── stories/              # Testimonies list, [id] detail, submit form
│   ├── thoughts/             # Devotionals list + [slug] detail
│   ├── qa/                   # Questions & Answers
│   ├── paint-praise/         # Paint & Praise info + photo gallery
│   ├── got-jesus/            # Salvation / gospel page
│   ├── about/  contact/      # Static-ish CMS-backed pages
│   ├── studio/[[...tool]]/   # Embedded Sanity Studio (/studio)
│   ├── api/                  # Route handlers (form submissions, uploads, webhooks, cron)
│   ├── sitemap.ts            # Generates /sitemap.xml
│   └── robots.ts             # Generates /robots.txt
├── components/               # UI + section components (SearchBox, PageHero, forms, …)
├── sanity/
│   ├── client.ts             # Read client
│   ├── serverClient.ts       # Write client (uses SANITY_API_WRITE_TOKEN)
│   ├── image.ts              # urlFor() image builder
│   ├── queries.ts            # All GROQ queries + typed fetch helpers
│   └── schemas/              # Content type definitions
└── lib/
    ├── site.ts               # siteConfig (name, url, nav, email)
    ├── seo.ts                # pageMeta() helper + default OG image
    └── ...                   # utils, video helpers
sanity.config.ts              # Studio config + desk structure
next.config.ts                # Image domains + security headers/CSP
```

## Content Model (Sanity)

**Project:** `yhnrn8rr` · **Dataset:** `production` (public IDs, safe to commit)

| Schema | Type | Purpose |
| --- | --- | --- |
| `siteSettings` | singleton | Logo, hero, founder, section images, About story, Got-Jesus steps, socials |
| `paintPraise` | singleton | Paint & Praise page copy, feature cards, and photo gallery |
| `devotional` | document | Devotionals ("Thoughts to Ponder") — title, slug, body, scripture, category |
| `testimony` | document | Stories/testimonies — text, photo/video, moderation `status` |
| `qa` | document | Questions & answers with categories |
| `page` | document | Generic CMS pages (About, Contact, Got Jesus?) with body + gallery |
| `comment` | document | Comments on testimonies (moderated) |
| `message` | document | Contact-form submissions |
| `report` | document | User reports of content |

User-generated types (`testimony`, `qa`, `comment`, `message`, `report`) carry a
moderation `status` and are only rendered publicly once **approved**.

## Routes & Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, welcome, featured sections, story CTA |
| `/stories` | Testimonies list + search |
| `/stories/[id]` | Full testimony (text/photo/video) + comments |
| `/stories/submit` | Submit-your-story form |
| `/thoughts` | Devotionals list + search + category filter |
| `/thoughts/[slug]` | Full devotional (renders headings + scripture) |
| `/qa` | Questions & Answers + search |
| `/paint-praise` | Paint & Praise info + photo gallery |
| `/got-jesus` | Gospel / salvation page |
| `/about`, `/contact` | About & contact (CMS-backed) |
| `/studio` | Sanity Studio (content admin) |
| `/sitemap.xml`, `/robots.txt` | Generated SEO files |

### API routes (`src/app/api/`)

`contact/submit`, `questions/submit`, `comments/submit`, `reports/submit`,
`stories/submit`, `videos/upload` (Vercel Blob), `webhooks/testimony-cleanup`
(Sanity webhook), and `cron/video-cleanup`.

## Forms & Moderation

Public forms POST to the API routes, which write to Sanity via the **server write
client** (`serverClient.ts`) using `SANITY_API_WRITE_TOKEN`.

> ⚠️ **Without `SANITY_API_WRITE_TOKEN` set (locally in `.env.local` and on Vercel),
> every form submission returns a 503.** This is the most common "forms are broken"
> cause.

Submissions land in the Studio unpublished/pending; the admin reviews and approves
them (sets `status: "approved"`) before they appear on the site.

## Search

Stories, Devotionals, and Q&A share a `SearchBox` component (`src/components/ui/search-box.tsx`):

- Filters **live as you type** across title **and** body text (substring match) —
  industry-standard full-text behavior, not title-prefix-only.
- Pressing **Enter** (or clicking the magnifier) blurs the field and **scrolls to the
  results**; a "N results for …" line gives feedback.

## SEO

- `metadataBase`, canonicals, `og:url`, sitemap, and robots all use the **www** host
  (the apex `ladies4jesus.com` issues a 308 → `www`, so www is canonical).
- **Per-page** titles, descriptions, and canonicals (`src/lib/seo.ts` → `pageMeta()`).
  Dynamic detail pages compute theirs in `generateMetadata`.
- Default Open Graph image + Twitter card.
- **Organization + WebSite** JSON-LD injected in the root layout.
- `app/sitemap.ts` enumerates static routes plus every devotional and testimony;
  `app/robots.ts` allows all, disallows `/studio` and `/api/`, and points to the sitemap.

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm/yarn/bun)
- Access to the Sanity project (`yhnrn8rr`) and a write token for form testing

### Install & run

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

Open http://localhost:3000 for the site and http://localhost:3000/studio for the CMS.

## Environment Variables

Create `.env.local` (never commit it):

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes | Public — `yhnrn8rr` |
| `NEXT_PUBLIC_SANITY_DATASET` | yes | Public — `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | yes | e.g. `2024-01-01` |
| `SANITY_API_WRITE_TOKEN` | yes (for forms) | **Server-only secret** (Editor role). Needed on Vercel too, or every form 503s |
| `BLOB_READ_WRITE_TOKEN` | for video upload | Vercel Blob token. Injected automatically on Vercel; for local dev run `vercel env pull .env.local` |
| `SANITY_WEBHOOK_SECRET` | for video cleanup | Shared secret with the Sanity webhook that deletes a testimony's Blob video when it's rejected/deleted |
| `CRON_SECRET` | for cron | Bearer secret Vercel Cron sends to authorize the daily abandoned-video cleanup route |

See [`.env.example`](./.env.example) for the full list with setup instructions for
the webhook and cron. The same variables must be configured in the **Vercel project
settings** for production.

## Scripts

```bash
npm run dev        # start dev server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run test       # Vitest (unit)
npm run test:watch # Vitest watch
npm run test:e2e   # Playwright (e2e)
```

## Sanity Studio

The Studio is embedded at **`/studio`** (config in `sanity.config.ts`). The desk
structure groups content as: **Site Settings**, **Paint & Praise** (page content),
**Devotionals**, **Stories & Testimonies**, **Q&A**, **Comments**, **Contact
Messages**, **Reported Content**, and **Pages**.

Because the Studio ships with the app, **schema and Studio changes deploy with a normal
git push** — there is no separate `sanity deploy` step. Content edits made in the Studio
go live on the site within ~60s (ISR `revalidate`), without a code deploy.

## Deployment

- Hosted on **Vercel**; deploys on push to `main`.
- Custom domain **www.ladies4jesus.com**; the apex `ladies4jesus.com` **308-redirects
  to www** (configured at the Vercel domain level).
- Ensure all [environment variables](#environment-variables) are set in the Vercel
  project (especially `SANITY_API_WRITE_TOKEN`).

## Security

`next.config.ts` sets a strict **Content-Security-Policy** and security headers
(`Referrer-Policy`, `X-Content-Type-Options`, `X-Frame-Options`,
`Permissions-Policy`, `Strict-Transport-Security`) for the public site. The `/studio`
route is intentionally **exempt from CSP** so the Sanity Studio can load its own
authenticated assets and connections. Allowed image/media/frame sources are limited to
Sanity's CDN, Vercel Blob storage, and YouTube/Vimeo embeds.

## Conventions

- **This is not stock Next.js.** See [`AGENTS.md`](./AGENTS.md): this version has
  breaking changes, so consult the bundled docs in `node_modules/next/dist/docs/`
  before writing framework code.
- Public Sanity IDs (`projectId`, `dataset`) are safe to commit; the **write token is
  not** — keep it in `.env.local` / Vercel env only.
- Queries and their typed fetch helpers live in `src/sanity/queries.ts`; UI reads from
  those helpers, never the raw client, so CMS hiccups fall back gracefully.
