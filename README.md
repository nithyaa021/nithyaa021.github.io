# Nithya Shree S — Portfolio

An editorial-style personal portfolio for **Nithya Shree S**, a BCA student and
developer at CHRIST (Deemed to be University), Bengaluru, who works across web,
mobile, computer vision and data. Built to be fast to scan for recruiters — and
deliberately role-neutral, so the same site works for engineering, AI, data or
product applications. Warm cream palette, serif display type, paper grain and a
small set of purposeful interactions.

**Live:** <https://nithyaa021.github.io/>

**Stack:** Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion.
The site is fully static - no server or database required.

---

## Run it locally

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`).

```bash
npm run build      # type-check + production build into dist/
npm run preview    # preview the production build
npm run typecheck  # types only
```

Node 20 or newer is recommended.

---

## Edit the content

**All copy and data live in one file: [`src/content.ts`](src/content.ts).**
You do not need to touch components to change text, dates, tags or links.

| Export | Controls |
| --- | --- |
| `site` | Name, role, title, description, tagline, email, LinkedIn, résumé path |
| `navigation` | Sticky nav links |
| `sections` | Section numbers and headings (`01 — About`, etc.) |
| `hero` | Name lines, meta column, stats, button labels |
| `marqueeItems` | Skills that scroll in the marquee |
| `about` | Intro paragraphs and quick-fact chips |
| `projects` | The four case studies (see below) |
| `experience` | Timeline entry: company, role, dates, bullets |
| `skillGroups` | Skill group labels and items |
| `certifications` | Badge cards |
| `beyond` | Kho Kho note, dates and chips |
| `education` | Schools, qualifications, years, scores |
| `contact` | Headline, labels, availability, footer note |

### Project placeholders

Each project has three clearly marked `TODO` fields:

```ts
githubUrl: "",   // TODO: add repository link
liveUrl: "",     // TODO: add live demo link
screenshot: "",  // TODO: add screenshot filename
```

- Leave `githubUrl` / `liveUrl` empty to hide that button.
- With `screenshot` empty, the card renders a typographic gradient artwork
  using the project's `tone` and `monogram`. This is intentional, not a
  missing-image error.

### Add a project screenshot

1. Drop the image into `public/`, e.g. `public/civiclens.png`.
2. Set the field to the filename:

   ```ts
   screenshot: "civiclens.png",
   ```

Use a path relative to the site root (`civiclens.png` or `./civiclens.png`) so
it also works when the site is hosted under a sub-path such as GitHub Pages.

Recommended size: **1600 × 1000** (or the same 16:10 ratio), compressed to
roughly 150–300 KB. Screenshots are lazy-loaded.

---

## Replace the résumé

The download buttons point to `public/resume.pdf`. Replace that file with a new
PDF (keep the filename), or update `site.resumeUrl` in `content.ts` if you use a
different filename.

---

## Assets and metadata

| File | Purpose |
| --- | --- |
| `public/favicon.svg` | “N” monogram favicon (vector) |
| `public/favicon-32.png` | Raster favicon fallback |
| `public/apple-touch-icon.png` | iOS home-screen icon |
| `public/og.png` | 1200 × 630 social preview image |
| `public/resume.pdf` | Downloadable résumé |
| `public/robots.txt` | Crawler rules (add a sitemap once you have a domain) |
| `public/fonts/*.woff2` | Self-hosted Instrument Serif, Caveat, Inter and JetBrains Mono |

The document title, description, Open Graph/Twitter tags and JSON-LD person
schema are in [`index.html`](index.html). Fonts are self-hosted and preloaded —
there are no third-party font requests at runtime.

### After deploying

The build uses `base: "./"`, so the same output works at a domain root (Vercel)
or a project sub-path (GitHub Pages).

For correct social previews and canonical URLs, update these in `index.html`
with your final absolute URL:

```html
<link rel="canonical" href="https://your-domain.com/" />
<meta property="og:image" content="https://your-domain.com/og.png" />
<meta property="og:url" content="https://your-domain.com/" />
<meta name="twitter:image" content="https://your-domain.com/og.png" />
```

Prefer an absolute URL for `og:image` — some social scrapers do not resolve
relative paths.

---

## Deploy

This repo deploys automatically to GitHub Pages at
<https://nithyaa021.github.io/> on every push to `main`, using the workflow in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (build with
`npm run build`, publish `dist/`). To publish a change, just commit and push:

```bash
git add -A
git commit -m "Update content"
git push
```

Watch the run with `gh run watch -R nithyaa021/nithyaa021.github.io`; it takes
about a minute.

### Vercel

1. Push the project to a Git repository.
2. Import it in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
4. Deploy — no environment variables are needed.

### GitHub Pages

The Actions workflow above handles this. Manual alternative:

1. Run `npm run build`.
2. Publish the `dist/` folder to the `gh-pages` branch, or use an Actions
   workflow that builds and uploads `dist` as the Pages artifact.
3. Because `base` is `"./"` and asset paths are relative, the site works at
   `https://<user>.github.io/<repo>/` without further configuration.

`dist/`, `node_modules/` and local editor files are already ignored in
`.gitignore`.

---

## Structure

```text
src/
  content.ts            ← all editable copy and data
  App.tsx               ← page composition, skip link, reduced-motion config
  index.css             ← Tailwind v4 theme tokens, grain, marquee, cursor
  components/
    Nav.tsx             ← sticky nav, mobile menu, active-section observer
    Hero.tsx            ← name reveal, status pill, pointer-following blobs
    Section.tsx         ← numbered section shell + oversized ghost number
    Work.tsx            ← project grid + modal state
    ProjectCard.tsx     ← hover-lift card
    ProjectModal.tsx    ← accessible case-study dialog with shared transition
    ProjectVisual.tsx   ← screenshot or generated typographic artwork
    Timeline.tsx        ← reusable vertical timeline
    Marquee.tsx         ← infinite skills strip
    ThemeToggle.tsx     ← light/dark switch, persisted in localStorage
    Cursor.tsx          ← custom cursor (fine pointers, motion allowed only)
    Reveal.tsx          ← scroll-triggered reveal wrapper
    …                   ← About, Experience, Skills, Certifications,
                          Beyond, Education, Contact, icons, status pill
  hooks/                ← theme, media query, body-scroll lock
  lib/                  ← class-name helper, shared easing
public/                 ← favicon, OG image, résumé, fonts, robots.txt
```

---

## Accessibility & motion

- Semantic landmarks, one `h1`, labelled sections, skip link and visible
  focus states.
- The case-study dialog traps focus, closes on `Esc` or backdrop click, locks
  body scroll and restores focus to the card that opened it.
- The mobile menu also traps focus, closes on `Esc` and returns focus to the
  menu button.
- Every animation respects `prefers-reduced-motion`; the custom cursor and
  pointer-following blobs are disabled for touch and reduced motion.
- Text and UI colours are chosen to meet WCAG AA contrast in both themes.

## Verified

Latest mobile Lighthouse run against the production build:

| Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- |
| 92 | 100 | 100 | 100 |

Scores vary slightly by machine and network conditions.

## Notes

- No invented metrics or links: project links are hidden until you fill in the
  placeholders.
- The site has no analytics, tracking scripts or heavy media, keeping the
  production payload small (roughly 130 KB of gzipped JavaScript and under
  10 KB of gzipped CSS, plus fonts).
