# AGENTS.md

Instructions for AI coding agents working in this repository. Humans should start with [README.md](./README.md).

## Project

Verteae marketing landing: a **static** Astro site for the posture & mobility wellness app.

- **Stack:** Astro 7, TypeScript (strict), Tailwind CSS 4 (`@tailwindcss/vite`), GSAP + ScrollTrigger, PostHog (`posthog-js`, EU Cloud `eu.i.posthog.com`)
- **Output:** static HTML/CSS/JS only — no SSR adapter, no React/Vue/Svelte islands, no backend
- **Locale:** UI copy is Spanish (`es-ES`); agent docs and this file are English
- **Domains:** site `https://verteae.com` · app CTA `https://app.verteae.com` (see `src/consts.ts`)
- **Analytics:** same PostHog project as the Angular app on `app.verteae.com` (app wiring in progress separately); consent-first, no session recording
- **Tone:** calm, minimalist, premium — closer to a meditation brand than a fitness tracker

## Commands

Node `>=22.12.0`. Package manager: npm.

| Command                              | Purpose                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------- |
| `npm install`                        | Install dependencies (sets git hooks via `prepare`)                       |
| `npm run dev`                        | Dev server (`localhost:4321`)                                             |
| `astro dev --background`             | Preferred when the agent starts the server — leave it running             |
| `astro dev stop` / `status` / `logs` | Manage the background Astro server                                        |
| `npm run build`                      | Production build → `./dist/`                                              |
| `npm run preview`                    | Preview the production build                                              |
| `npm run format`                     | Prettier write                                                            |
| `npm run lint`                       | ESLint                                                                    |
| `npm run check`                      | `astro check` (types + Astro diagnostics)                                 |
| `npm test`                           | Day-schedule and sun-arc tests (`node:test`)                              |
| `npm run verify`                     | `format:check` + `lint` + `check` — run before finishing non-trivial work |

Git hooks (`.githooks/`): pre-commit formats staged files with Prettier; pre-push to `main` runs `npm run verify`.

## Architecture

```text
src/
  pages/index.astro          # Page composition only — import chapters, no heavy markup
  pages/privacidad.md        # Privacy policy (LegalLayout)
  pages/terminos.md          # Terms of use (LegalLayout)
  pages/faq.md               # Public FAQ (LegalLayout)
  layouts/Layout.astro       # Document shell + global CSS + PostHog + CookieConsent + ViewportChrome + WebMCP
  layouts/LegalLayout.astro  # Markdown document pages — no chapter HUD, home control + footer
  components/chapters/       # Page sections (Hero…Closing)
  components/ui/             # Reusable UI (Brand*, Phone*, AppCta, SectionGlow, ScreenshotSlide, …)
  components/overlays/       # ScreenshotLightbox, CookieConsent, ViewportChrome
  components/head/           # Seo, PostHog
  components/Footer.astro
  data/copy.ts               # All marketing copy (Spanish)
  data/chapters.ts           # Chapter ids, element ids, nav labels
  data/screenshots.ts        # Screenshot metadata + imports from src/assets/screenshots/
  consts.ts                  # APP_URL, SITE_ORIGIN, LEGAL, LEGAL_ABSOLUTE, SEO, theme storage / theme-color
  lib/screenshots.ts         # Build-time getImage() optimization for product screenshots
  scripts/gsap.ts            # GSAP + ScrollTrigger/ScrollToPlugin registration
  scripts/motion.ts          # prefersReducedMotion() (no GSAP dependency)
  scripts/dom.ts             # $/$$ query helpers for client scripts
  scripts/deferred-image.ts  # Lazy reveal helper for screenshot <img>
  scripts/analytics.ts       # Typed PostHog helpers (CTA, lightbox, chapter views / nav)
  scripts/theme.ts           # Light/dark apply + persist (`verteae-theme`)
  scripts/chapter-nav.ts     # ViewportChrome section menu (open/close, active chapter)
  scripts/scroll-to-chapter.ts # GSAP ScrollToPlugin jump to a chapter
  scripts/webmcp.ts          # WebMCP tool registration for in-browser agents
  scripts/day/               # DayChapter client modules (sun arc, schedule, rail, init)
  styles/global.css          # @theme tokens, fonts, a11y base
public/                      # Favicons, OG image, local WOFF2 fonts, static SVGs
docs/landing-guion.md        # Narrative / scroll storyboard
DESIGN.md                    # Full design-system source of truth
.env.example                 # PUBLIC_POSTHOG_PROJECT_TOKEN, PUBLIC_POSTHOG_HOST
```

Page flow (`src/pages/index.astro`): Hero → Spine → Day → Product → Pause → Capabilities → Closing → Footer.

Client behavior lives in plain `<script>` blocks inside `.astro` components (bundled by Astro — not framework islands). Import shared helpers with the `@/*` → `src/*` path alias. Client modules live in `src/scripts/`; build-only helpers in `src/lib/`. Register GSAP only via `src/scripts/gsap.ts`.

## Conventions

### Content & URLs

- Edit Spanish copy in `src/data/copy.ts`, not hard-coded in templates when a string already lives there.
- App/legal/SEO constants: `src/consts.ts`. Site origin: `astro.config` `site` (consumed as `Astro.site` for canonical/OG/sitemap).
- Primary CTA label lives in `cta.label` (`src/data/copy.ts`) and links to `APP_URL` via `AppCta`.

### Design tokens

Canonical rules: [DESIGN.md](./DESIGN.md) and `.github/instructions/design.instructions.md`.

- Use semantic Tailwind utilities from `@theme` (`bg-primary`, `text-on-surface`, `rounded-xl`, `shadow-soft`, …).
- **Never** raw hex or arbitrary radii in templates (`bg-[#…]`, `rounded-[…]`).
- **Never** `dark:` utilities — remap tokens under `html.dark` in `src/styles/global.css`.
- Outfit = `font-display` (headings/brand); Figtree = `font-body` (body/labels).
- Inline Heroicons SVGs (`stroke-width="1.5"`); do **not** add the `heroicons` npm package. Decorative SVGs: `aria-hidden="true"`.
- First viewport: brand-first, one composition — no dashboard clutter (stats, card grids, promo chips).

### Motion

- Prefer transforms/opacity; respect `prefersReducedMotion()` from `src/scripts/motion.ts`.
- Scroll-linked sections use ScrollTrigger; reduced-motion paths must remain readable without pinning/scrub.
- Skills under `.agents/skills/gsap-*` when changing animation code.

### Code style

- TypeScript strict; prefer `as const` data modules.
- Comments only for non-obvious constraints — never teach Astro/architecture in code comments.
- Explain Astro concepts in chat only; when comparing frameworks for the learner, use **Angular** mappings (routes ↔ `src/pages/`, props ↔ `Astro.props`, layout/slot ↔ `Layout` + `<slot />`, services ↔ `src/scripts` / `src/lib` / `src/data`).
- Pace explanations; the human is learning Astro and prefers step-by-step work with stops.

### Analytics (PostHog)

Consent-first product analytics via `posthog-js` (PostHog Cloud EU). Shared project with the Angular app on `app.verteae.com`. Env: `PUBLIC_POSTHOG_PROJECT_TOKEN`, `PUBLIC_POSTHOG_HOST` (see `.env.example`; never commit `.env`).

| Piece                                         | Role                                                                                                                                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/head/PostHog.astro`           | Loads & inits PostHog (`opt_out_capturing_by_default: true`, consent persisted in a cookie, `cross_subdomain_cookie: true`, `disable_session_recording: true`)                                |
| `src/components/overlays/CookieConsent.astro` | Non-blocking Accept/Reject banner. The shared PostHog consent cookie wins; `localStorage` key `verteae-cookie-consent` mirrors it and is only the fallback while that cookie is still pending |
| `src/scripts/analytics.ts`                    | Typed helpers: `trackAppCtaClick`, `trackLightboxOpened`, `trackChapterNavClicked`, `initAppCtaTracking`, `initChapterViewTracking`                                                           |
| `src/layouts/Layout.astro`                    | Mounts PostHog + CookieConsent + ViewportChrome; calls `initAppCtaTracking` + `initChapterViewTracking`                                                                                       |

Nothing is captured until the visitor accepts. The accept/reject choice is stored in a first-party cookie shared by `verteae.com` and `app.verteae.com`. Session recording stays off (health/wellness product). Page views use PostHog’s automatic `$pageview` — there is no custom `landing_view` event.

Custom events (snake_case names; extend via `src/scripts/analytics.ts`, do not call `posthog.capture` ad hoc from components):

| Event                 | Properties                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------- |
| `app_cta_clicked`     | `placement`: `'hero' \| 'product' \| 'close'`                                                |
| `lightbox_opened`     | `screenshot_index`                                                                           |
| `chapter_viewed`      | `chapter`: `'hero' \| 'spine' \| 'day' \| 'product' \| 'pause' \| 'capabilities' \| 'close'` |
| `chapter_nav_clicked` | `chapter`: `'hero' \| 'spine' \| 'day' \| 'product' \| 'pause' \| 'capabilities' \| 'close'` |

## Do not

- Do not add React/Vue/Svelte, SSR adapters, APIs, databases, or auth unless explicitly requested.
- Do not add a second analytics SDK or parallel tracker — extend the existing PostHog layer (`head/PostHog.astro`, `overlays/CookieConsent.astro`, `scripts/analytics.ts`). Keep new event names in `snake_case`. Never capture or opt-in without going through the consent flow (`opt_out_capturing_by_default` + banner / shared consent cookie). Do not enable session recording.
- Do not invent backend or product features beyond this marketing surface.
- Do not commit secrets, `.env*`, or rewrite git history / force-push unless the user asks.
- Do not invent commits or PRs unless the user asks.
- Do not duplicate the full design system into this file — update `DESIGN.md` / `global.css` when tokens change.

## Definition of done

For UI or behavior changes:

1. Match design tokens and landing tone (calm, Spanish copy).
2. Keep reduced-motion and keyboard/`dialog` patterns working where touched.
3. Run `npm run verify` (or at least `check` + `lint` for the touched area) and fix failures.

## Related docs

| Doc                                              | Use                                     |
| ------------------------------------------------ | --------------------------------------- |
| [README.md](./README.md)                         | Human setup and overview                |
| [DESIGN.md](./DESIGN.md)                         | Tokens, typography, do/don't            |
| [docs/landing-guion.md](./docs/landing-guion.md) | Scroll narrative / storyboard           |
| `.agents/skills/`                                | Astro, GSAP, a11y, SEO, Tailwind skills |
| `.cursor/rules/agent-communication.mdc`          | Cursor-specific teaching/comment rules  |

Full Astro docs: https://docs.astro.build · AGENTS.md format: https://agents.md/
