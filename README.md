# K. Chethan Chowdhary — portfolio

A paper-themed portfolio: a sheet on a desk that folds into a paper plane as you scroll,
a pinned list of projects, a cutting-mat "About" desk you can rearrange, a timeline, and a
letter that opens your mail app. `/flat` is the same site without the folding animation.

Built with Next.js (App Router), GSAP + ScrollTrigger and Lenis. No backend.

## Edit your content

Everything personal is in **`src/content/site.ts`**: name, links, about text, projects,
timeline. Your photo is `public/me/chethan.webp`.

After you deploy, set `site.url` in that file to your real address (it is used for SEO
and the share image).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Check before deploying

```bash
npm run lint       # type check
npm run build
```

## Deploy (Vercel)

```bash
npx vercel         # preview
npx vercel --prod  # production
```

Or push this folder to a GitHub repo and import it at vercel.com/new.

## Where things are

| Part | File |
| --- | --- |
| Header, clock, "Lay it flat" (F key) | `src/components/Header.tsx` |
| Folding desk hero | `src/components/FoldHero.tsx` |
| Headline with plane trail | `src/components/Statement.tsx` |
| Work list + sheets | `src/components/Work.tsx`, `Illustration.tsx` |
| Project pages | `src/app/work/[slug]/page.tsx` |
| About desk (draggable) | `src/components/About.tsx`, `Draggable.tsx` |
| Timeline ("click for wind") | `src/components/Timeline.tsx` |
| Letter + envelope | `src/components/Contact.tsx` |
| Title-block footer | `src/components/Footer.tsx` |
| SEO: share image, sitemap, robots | `src/app/opengraph-image.tsx`, `sitemap.ts`, `robots.ts` |

Visitors who prefer reduced motion get a still desk and no smooth scrolling.
