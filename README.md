# Priya Parikh — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS. Editorial, two-mode
(light/dark) portfolio built around a data-driven content layer, so new
projects, essays, links, and photos can be added without touching layout
code.

## 1. Run it locally

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. Edit any file in `content/` and the browser
updates automatically.

## 2. Replace photographs

Every image reference is a plain file path or URL string inside `content/`
— there is no image logic in the components themselves.

1. Drop your image files into `public/images/` (create subfolders as you like,
   e.g. `public/images/product/`, `public/images/hob/`).
2. Update the matching `src` field:
   - Homepage portrait → `content/profile.ts` → `portrait.src`
   - Social preview image → `app/layout.tsx` → `openGraph.images`
   - Case study images → the relevant file in `content/product-projects/`
   - House of Belonging images → `content/home-projects/`,
     `content/writing/`, `content/community/`
3. Always fill in the matching `alt` field with a factual, descriptive
   sentence — this is required for accessibility and is never optional.

Images render in grayscale by default (per the visual direction) and
soften slightly on hover — that's the `.grayscale-image` class in
`app/globals.css`; remove it from a component if a specific image should
stay in color.

## 3. Add or edit a Product Management case study

1. Copy `content/product-projects/sample-case-study.ts` to a new file,
   e.g. `rivetai-case-study-02.ts`.
2. Fill in every field. Any optional field (`whyItMattered`, `tradeoffs`,
   `metrics`, etc.) can be **deleted entirely** if you don't have that
   content yet — the template hides sections with no data, it never
   renders a placeholder-looking empty section.
3. Import it and add it to the array in `content/product-projects/index.ts`.
4. It will automatically appear on `/product-management` and get its own
   page at `/product-management/[slug]`.

To reorder or hide projects for a specific role you're applying to, edit
the `featuredFor` array on each case study (e.g. `["ai-product"]`) and
filter `caseStudies` by that tag wherever you render the index — the data
is already structured for this; the current build shows all of them by
default.

## 4. Add links

All links live in `content/links.ts`. Each link has an `isPublic` flag —
**links only render once `isPublic: true`**, so nothing half-finished or
unverified ever ships. Set the flag once you've confirmed the URL is
correct and meant to be public.

## 5. Add a new talk, essay, or app

- **Essay / poem / travel piece:** copy
  `content/writing/sample-essay.ts`, fill it in, add it to
  `content/writing/index.ts`. Set `hasInternalPage: true` only if you want
  a full page on this site at `/house-of-belonging/[slug]` — otherwise it
  links straight out to Substack/wherever it's published.
- **Talk or podcast appearance:** add an entry to
  `content/speaking/index.ts`.
- **Self-built / vibecoded product:** add an entry to
  `content/apps/index.ts`. The type (`VibecodedProduct`) already has
  fields for stack, hypothesis, evaluation approach, etc. — fill in what's
  real and delete the rest.

## 6. Deploy to Vercel

1. Push this project to a GitHub repo.
2. Go to vercel.com → New Project → import the repo. Vercel auto-detects
   Next.js; no config needed.
3. Add your custom domain under Project → Settings → Domains.
4. Every push to `main` redeploys automatically.

---

## What's built (initial scope)

- Full design system in `tailwind.config.ts` + `app/globals.css`
  (color, type, motion, the "safelight" chartreuse focus/hover treatment)
- Persistent, keyboard-accessible global navigation (`components/Nav.tsx`)
  with light/dark toggle that respects system preference on first visit
  and persists the user's choice
- Homepage split-screen layout (`app/page.tsx`) with portrait, primary
  links, large section navigation, and an About accordion that expands
  in place and responds to `/#about`
- `/product-management` index + reusable case-study template
  (`components/CaseStudyTemplate.tsx`) with progressive disclosure —
  optional sections hide themselves when empty
- `/house-of-belonging` index + reusable long-form editorial template
  (`components/EditorialTemplate.tsx`)
- Fully typed, data-driven content layer under `content/` for case
  studies, essays, home projects, community events, research threads,
  speaking, and apps — one filled-in sample per type
- `ConfidentialityNote` and `MetricCallout` components for handling
  sensitive/partial product data honestly
- Sitemap, robots.txt, Open Graph metadata scaffolding, skip-to-content
  link, visible focus states, `prefers-reduced-motion` support

## What's explicitly NOT written yet

No biography, project outcomes, metrics, or testimonials have been
invented. Every fact field is a bracketed placeholder — search the
project for `[ADD` to find all of them, e.g.:

```bash
grep -rn "\[ADD\|\[CONFIRM" content/ app/
```

### Still needed from Priya
- Current city (for `content/profile.ts` → `location`)
- Final About copy (3 short paragraphs)
- Resume file/URL + confirmation it's OK to be public
- LinkedIn URL, contact email, Substack URL — and confirmation each is
  public (`content/links.ts`)
- Portrait photo + product/home/writing images
- Real case study content for RivetAI projects, TV roadmap work, and any
  vibecoded product — problem, decisions, outcomes, metrics (labeled by
  type: public / internal / directional / qualitative estimate)
- Forever-home project details, materials, and photos
- Writers' Evening details and any photos
- Confirmation on what's safe to publish vs. redact vs. keep text-only
  for each product case study
