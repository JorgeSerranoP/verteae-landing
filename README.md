# Verteae Landing

Public marketing site for **Verteae** — a posture and mobility wellness app. Calm, minimalist scroll narrative that leads to the web app at [app.verteae.com](https://app.verteae.com).

UI copy is Spanish (`es-ES`). Design tokens match the product app so brand stays consistent across surfaces.

## Stack

- [Astro](https://astro.build) 7 — static site generation
- [TypeScript](https://www.typescriptlang.org/) (strict)
- [Tailwind CSS](https://tailwindcss.com/) 4 via `@tailwindcss/vite`
- [GSAP](https://gsap.com/) + ScrollTrigger for scroll-driven motion
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [PostHog](https://posthog.com/) (`posthog-js`) — product analytics (EU Cloud, consent-first)

No UI framework islands, no SSR adapter, no backend.

## Requirements

- Node.js **≥ 22.12.0**
- npm

## Getting started

```sh
npm install
cp .env.example .env   # then set PUBLIC_POSTHOG_* values
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

```sh
npm run build      # output → ./dist/
npm run preview    # preview the production build
```

### Environment variables

Copy [`.env.example`](./.env.example) to `.env` (gitignored). Required for analytics:

| Variable                       | Purpose                                           |
| ------------------------------ | ------------------------------------------------- |
| `PUBLIC_POSTHOG_PROJECT_TOKEN` | PostHog project API key                           |
| `PUBLIC_POSTHOG_HOST`          | PostHog API host (EU: `https://eu.i.posthog.com`) |

Same PostHog project as the app at [app.verteae.com](https://app.verteae.com) (shared funnel, in progress).

## Scripts

| Command                | Action                              |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the local dev server          |
| `npm run build`        | Build the static site to `./dist/`  |
| `npm run preview`      | Preview the production build        |
| `npm run format`       | Format with Prettier                |
| `npm run format:check` | Check formatting                    |
| `npm run lint`         | Run ESLint                          |
| `npm run check`        | Run `astro check`                   |
| `npm run verify`       | Format check + lint + `astro check` |

`npm install` configures git hooks (`.githooks/`): Prettier on commit, and `verify` before pushing to `main`.

## Project structure

```text
/
├── public/                 # Favicons, OG image, local fonts, static images
├── src/
│   ├── assets/screenshots/ # App screenshots (optimized via astro:assets)
│   ├── components/
│   │   ├── chapters/       # Page sections (Hero…Closing)
│   │   ├── ui/             # Brand*, PhoneMockup, AppCta, SectionGlow, …
│   │   ├── overlays/       # ScreenshotLightbox, CookieConsent
│   │   ├── head/           # Seo, PostHog
│   │   └── Footer.astro
│   ├── data/               # Copy (`copy.ts`) and screenshot metadata
│   ├── layouts/            # Document layout (wires PostHog + CookieConsent)
│   ├── lib/                # Build-time helpers (screenshot optimization)
│   ├── scripts/            # Browser modules (GSAP, motion, DOM, analytics)
│   ├── pages/              # Routes (`index.astro`, `robots.txt.ts`)
│   ├── styles/global.css   # Design tokens (`@theme`) + base styles
│   └── consts.ts           # App URL, SEO, legal links
├── docs/                   # Narrative guion and audits
├── .env.example            # PUBLIC_POSTHOG_* template (do not commit .env)
├── DESIGN.md               # Design system (source of truth)
└── AGENTS.md               # Instructions for AI coding agents
```

Page sections (in order): Hero → Spine → Day → Product → Pause → Capabilities → Closing → Footer.

## Design system

Tokens, typography, spacing, and do/don't rules live in **[DESIGN.md](./DESIGN.md)**.

Canonical CSS implementation: `src/styles/global.css` (`@theme`).

- Palette: sage & cream
- Display font: Outfit · Body: Figtree (self-hosted WOFF2 in `public/fonts/`)
- Use semantic utilities only (`bg-primary`, `text-on-surface`, …) — no raw hex in templates

## Content

| What                          | Where                     |
| ----------------------------- | ------------------------- |
| Marketing copy (ES)           | `src/data/copy.ts`        |
| Screenshot alts / captions    | `src/data/screenshots.ts` |
| Site / app / SEO / legal URLs | `src/consts.ts`           |
| Scroll storyboard             | `docs/landing-guion.md`   |

## Docs for agents

If you use Cursor, Codex, or another coding agent, see **[AGENTS.md](./AGENTS.md)** for commands, architecture, and project conventions. Astro reference: https://docs.astro.build
