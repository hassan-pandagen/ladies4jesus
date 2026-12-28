# Accessibility checks: Ladies 4 Jesus

## Automated check: 2026-12-15

- **Tool:** Lighthouse 13.8.0 CLI (`npx lighthouse <url> --only-categories=accessibility --form-factor=mobile`), headless Chrome. No PageSpeed Insights API key was used.
- **Site:** https://www.ladies4jesus.com (the live production site)
- **Run time:** 2026-12-15, 13:53–13:54 UTC
- **Pages:** the home page plus five pages from `/sitemap.xml`: the three main content sections (Stories, Devotionals, Q&A) and the two main public forms (Share Your Story, Contact).
- **Limits:** Lighthouse is automated and only tests rules a machine can check. A full score would not mean the site conforms to WCAG. Keyboard use, screen reader output and zoom behaviour need the manual checks below.

| Page | URL | Score | Failed audits (elements) |
| --- | --- | --- | --- |
| Home | https://www.ladies4jesus.com/ | 96 | `color-contrast` (1) |
| Stories | https://www.ladies4jesus.com/stories | 96 | `color-contrast` (2) |
| Devotionals | https://www.ladies4jesus.com/thoughts | 96 | `color-contrast` (12) |
| Q&A | https://www.ladies4jesus.com/qa | 95 | `color-contrast` (5), `heading-order` (1) |
| Share Your Story | https://www.ladies4jesus.com/stories/submit | 96 | `color-contrast` (11) |
| Contact | https://www.ladies4jesus.com/contact | 93 | `color-contrast` (1), `link-in-text-block` (1) |

### What failed

**`color-contrast`** (all six pages). The required ratio is 4.5:1. The failing colour pairs were:

| Text on background | Measured ratio | Where |
| --- | --- | --- |
| White `#ffffff` on brand pink `#fb5fab` | 2.86:1 | Pink buttons: Stories CTAs, Devotionals category filter, Q&A "Ask" submit, Contact submit |
| `#9d9699` on white (12px) | 2.89:1 | Card meta text (home, Devotionals), form help text (Share Your Story) |
| `#b0abae` on white (14px) | 2.26:1 | "(optional)" hints in form labels (Q&A, Share Your Story) |
| `#888082` on `#fdfaf8` | 3.7:1 | Q&A intro line |
| `#877e80` on `#fbf6f1` | 3.67:1 | Consent checkbox label (Share Your Story) |

**`heading-order`** (Q&A). An `h3` in the "Ask a question" block (`div#ask`) skips a heading level.

**`link-in-text-block`** (Contact). A link (`#c4197b`) has a 1.1:1 contrast with the text around it (`#756d71`) and no underline, so it can only be told apart by its colour. The minimum is 3:1, or a non-colour cue such as an underline.

## Fixes made: 2026-12-15

These are in the working copy and have not been deployed. The live site still shows the baseline above until they ship.

| Area | Change | Files |
| --- | --- | --- |
| Contrast: pink buttons | White text now sits on `rose-deep` #c4197b (5.57:1). Hover uses the new `rose-darker` #a8146a (7.06:1). Selected filter chips match. | `globals.css`, `ui/button.tsx`, the forms, `qa-browser.tsx`, `thoughts-browser.tsx`, `report-button.tsx` |
| Contrast: grey text | `text-foreground/30–60` changed to `/75` (at least 5.25:1 on every site background). Placeholders changed to `/70` (at least 4.57:1). | 20 components and pages |
| Contrast: pink text | Labels ("Our Story", "Step 1", Q&A categories) and required-field asterisks now use `rose-deep`. Decorative icon tiles and the logo's "4" are unchanged. | `about`, `got-jesus`, `qa-browser`, the forms |
| Link not shown by colour alone | The inline "Click here to submit" link on Contact is always underlined. | `contact/page.tsx` |
| Heading order | The Q&A "Ask a question" heading and the story "Thank you" heading changed from h3 to h2. Devotional Subheadings now render as h3 (they used to be flattened to h2). | `question-form.tsx`, `story-submit-form.tsx`, `thoughts/[slug]/page.tsx` |
| Mobile menu | Escape and the backdrop now return focus to the menu button. The links sit in `<nav aria-label="Mobile">`. | `site-header.tsx` |
| Keyboard: uploads | The photo and video file inputs were `display: none`, so keyboard users couldn't reach them. They are now visually hidden but focusable, and their label shows the focus ring. | `story-submit-form.tsx` |
| Form errors | The APIs now return the `field` an error is about. That field gets `aria-invalid`, is linked to the error with `aria-describedby` and receives focus. Help text is linked to the story and comment fields, and the video error to the video input. | `lib/use-field-error.ts`, 4 forms, 4 API routes |
| CMS: image descriptions | New "Image description (alt text)" field on devotional covers, page and Paint & Praise gallery photos, and blog covers and body images. Publishing is blocked while an image has no description. On testimony photos it is a warning only, so approving a story isn't blocked. Pages use the description, with the old fallback text when none is set. | `sanity/schemas/fields.ts`, 6 schemas, `queries.ts`, 5 render sites |
| CMS: headings | Body fields offer only Normal, Heading (h2), Subheading (h3) and Quote; H1 and H4–H6 are removed. A Subheading placed before any Heading blocks publishing. Live content was checked first: it uses only Normal, H2 and H3. | `fields.ts`, `post`, `devotional`, `page`, `qa` schemas |
| Lint | The full `eslint-plugin-jsx-a11y` recommended rule set is now on. It found the video caption gap below. | `eslint.config.mjs`, `package.json` |
| Regression tests | axe-core WCAG 2.0/2.1/2.2 A and AA checks on the six pages, plus menu focus return, keyboard-reachable uploads (Playwright), field error wiring and the heading rule (Vitest). These run in the existing CI workflow. | `tests/e2e/accessibility.spec.ts`, `submission-accessibility.test.tsx`, `fields.test.ts` |

## Re-test after fixes: 2026-12-15

**Lighthouse 13.8.0, mobile, accessibility only.** This was run on a local production build (`next build` then `next start` on port 3100, using live Sanity content) between 14:08 and 14:09 UTC. It was not run on the live site.

| Page | Before (live) | After (local build) | Failed audits after |
| --- | --- | --- | --- |
| `/` | 96 | 100 | none |
| `/stories` | 96 | 100 | none |
| `/thoughts` | 96 | 100 | none |
| `/qa` | 95 | 100 | none |
| `/stories/submit` | 96 | 100 | none |
| `/contact` | 93 | 100 | none |

**Test suite, same build:**

| Command | Result |
| --- | --- |
| `npm run typecheck` | pass |
| `npm run lint` (with jsx-a11y recommended rules) | pass, 0 problems |
| `npm test` (Vitest) | 4 files, 12 tests, all passed |
| `npm run build` | pass |
| `npm run test:e2e` (Playwright and axe-core, desktop Chrome) | 10 tests, all passed. axe found 0 WCAG A/AA violations on all six pages. |

A score of 100 means the automated rules pass. It does not mean the site conforms to WCAG.

## Keyboard focus hidden under the header: 2026-12-28

Found on the live site. The header is sticky, so going back up a page with Shift+Tab could leave the focused field or link completely underneath it (WCAG 2.4.11).

**Fix.** `scroll-padding-top: 6rem` on `html` in `globals.css`. The seven `scroll-mt-24` classes were removed in the same change, because the two add up and jumps would have stopped twice as far down. Section jumps still stop 96px from the top.

**Check.** Headless Chrome, Tab forward 48 times and Shift+Tab back 48 times, on one local build with the rule switched off and then on. Nothing was submitted.

| Page | Screen | Hidden before | Hidden after |
| --- | --- | --- | --- |
| `/contact` | 390 x 844 | 5, including the name field | 0 |
| `/contact` | 320 x 640 | 6, including the email field | 0 |
| `/contact` | 1280 x 800 | 1 | 0 |
| `/stories/submit` | 390 x 844 | 4, including the video link field | 0 |
| `/stories/submit` | 320 x 640 | 5, including the name field | 0 |
| `/stories/submit` | 1280 x 800 | 1 | 0 |
| `/qa` | 390 x 844 | 4 | 0 |
| `/qa` | 320 x 640 | 2 | 0 |
| `/qa` | 1280 x 800 | 0 | 0 |

The skip link was not counted: it is drawn above the header and is visible when focused.

Two new Playwright tests cover `/contact` and `/stories/submit`. They fail when the rule is switched off. Type check, lint, 12 unit tests, the build and all 12 Playwright tests pass. The live re-check is below.

**Live check after deploy, 2026-12-28.** Headless Chrome on www.ladies4jesus.com at 390 x 844: Tab to the last item, then Shift+Tab all the way back. Nothing was submitted.

| Page | Items checked below the header | Hidden behind the header | Closest to the top of the screen (header ends at 65px) |
| --- | --- | --- | --- |
| `/contact` | 21 | 0 | 107px |
| `/stories/submit` | 24 | 0 | 120px |

## Button name, text over photos and autofill: 2026-12-28

Found in a test of all 21 pages in the live sitemap, at phone and desktop size, on 28 December 2026. Fixed in the code; not live until this is deployed.

**Fixes**

- **Button name (WCAG 2.5.3).** The story button shows "Report this story", but its name for assistive technology was "Report this". The two now match, so voice control can press it. On comments, the icon-only button is now named "Report this comment". (`report-button.tsx`)
- **Text over photos and gradients (WCAG 1.4.3).** Page banners have a white label and a stronger plum layer. The homepage banner has a stronger cream layer and darker text. The "Your story" panel now ends in the deeper pink, with white text. (`page-hero.tsx`, `hero.tsx`, `story-cta.tsx`) The pink "4" in the site name is unchanged, because logos are exempt.
- **Autofill (WCAG 1.3.5).** The visitor's name and email fields on the contact and story forms, and the email field on the question form, now have `autocomplete` hints. The comment form already had them.

**Contrast check.** Headless Chrome, real pixels behind each line of text. Before is the live site; after is a local production build. Each figure is the worst single pixel. Normal text needs 4.5:1 and large text 3:1.

| Text | Needs | 390px before | 390px after | 1280px before | 1280px after |
| --- | --- | --- | --- | --- | --- |
| Home: "Leave encouraged." | 3 | 2.07 | 4.12 | 2.33 | 4.34 |
| Home: tagline | 4.5 | 3.54 | 7.58 | 3.92 | 8.12 |
| Home: sentence in the "Your story" panel | 4.5 | 3.02 | 4.93 | 3.31 | 5.00 |
| Banner label: About | 4.5 | 2.29 | 5.21 | 2.31 | 5.28 |
| Banner label: Blog | 4.5 | 1.89 | 4.97 | 1.81 | 4.51 |
| Banner label: Contact | 4.5 | 2.52 | 5.67 | 3.99 | 7.91 |
| Banner label: Got Jesus? | 4.5 | 1.89 | 4.83 | 1.81 | 4.50 |
| Banner label: Paint & Praise | 4.5 | 1.88 | 4.73 | 1.83 | 4.54 |
| Banner label: Q&A | 4.5 | 2.23 | 5.44 | 2.95 | 6.56 |
| Banner label: Devotionals | 4.5 | 1.89 | 4.97 | 1.77 | **4.40** |
| Banner label: Stories | 4.5 | 1.67 | **3.96** | 1.59 | **3.77** |
| Banner titles, all nine pages (lowest) | 3 | 2.29 | 4.71 | 1.86 | 3.99 |
| Banner sentences, all nine pages (lowest) | 4.5 | 3.26 | 5.58 | 3.14 | 5.53 |

**Follow-up the same day.** The Stories and Devotionals labels (bold in the table) still missed 4.5:1 in small bright spots of their photos. All banner labels now have a soft plum glow behind the words only, so the rest of the photo is not darkened. Re-measured on a new local build, on the eight pages with a label, at 320, 390, 768, 1280 and 1920px wide. Worst single pixel in the label's line:

| Label | Lowest at any width |
| --- | --- |
| Stories | 5.80 |
| Devotionals | 5.36 |
| The other six pages | 5.86 |

**Looked at** by eye at 390 and 1280px: the homepage, `/thoughts`, `/got-jesus`, `/contact` and one story. The photos are darker (paler on the homepage) but still clear, and the words over them are easy to read. No form was submitted and nothing was uploaded.

**Tests:** type check, lint, 12 unit tests, the build and all 12 Playwright tests pass.

## Known gaps and next steps

1. **Deploy, then re-run Lighthouse on the live URLs.** Add the live results here.
2. **Video captions.** Visitor-uploaded testimony videos have no captions, which fails WCAG 1.2.2. The lint rule is switched off at that one line with a note pointing here. A fix needs a way to add captions, for example a captions file field in the Studio or auto-generated captions.
3. **Existing images without descriptions.** The 8 Paint & Praise gallery photos and the 1 approved testimony photo have no description yet. The Studio will ask for them the next time those documents are edited and published. Until then, the pages use the caption or the old fallback text.
4. **Studio behaviour has not been clicked through.** The rules compile and the heading rule has unit tests, but nobody has opened `/studio` to watch the new messages appear.
5. **Pages not in the automated tests:** `/blog`, `/paint-praise`, `/got-jesus`, `/about`, and the devotional and story detail pages. Add them to `tests/e2e/accessibility.spec.ts` when convenient.
6. **Heading order in one devotional.** `/thoughts/bearing-the-name` starts with a Subheading, "More Than Just Our Words", before any Heading. Change it to Heading in Sanity.

## Manual checks (to be filled in by Hassan)

| Check | Date | Pages tested | Browser / AT | Result | Issues found |
| --- | --- | --- | --- | --- | --- |
| Keyboard only |  |  |  |  |  |
| Screen reader (NVDA or Narrator) |  |  |  |  |  |
| 200% zoom |  |  |  |  |  |
