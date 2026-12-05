<p align="center">
  <img src="public/favicon.svg" alt="Verteae" width="88" />
</p>

<h1 align="center">Verteae</h1>

<p align="center">
  Short routines for posture and mobility.<br />
  A few minutes, in the gap you already have.
</p>

<p align="center">
  <a href="https://verteae.com"><strong>verteae.com</strong></a>
  ·
  <a href="https://app.verteae.com">Open the app</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 7" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Node.js-22.12-3c873a?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 22.12" />
  <a href="https://github.com/JorgeSerranoP/verteae-landing/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/JorgeSerranoP/verteae-landing/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI" /></a>
</p>

Verteae is a mobile web app for people who sit most of the day and want a calm habit, not a workout. You pick a goal, get a short routine, and keep a light record of the days you showed up. The interface is in Spanish. Nothing nags you about a streak, and you can start without creating an account.

This repository is the public site at [verteae.com](https://verteae.com). It tells that story in one scroll and sends people to [the app](https://app.verteae.com).

The project is active. The site in use is [verteae.com](https://verteae.com).

![Verteae: posture and mobility for the day you already have](./public/og-image.png)

## The page

The home page is one scroll.

- **Inicio** introduces the brand and links to the app
- **Postura** follows three beats: the day compresses you, a few minutes are enough, and short routines without a rush
- **Tu día** moves through morning, midday, and evening, with a single reminder
- **La app** shows the product in a phone. A tap opens the screenshot larger
- **Una pausa** is the gesture: open where you are, a few minutes, then back to the day
- **Capacidades** covers reminders, routines by group, a look at the week, no required account, install on a phone, and offline use
- **Empezar** closes with another link to the app

The footer links to [privacy](https://verteae.com/privacidad), [terms](https://verteae.com/terminos), and the [FAQ](https://verteae.com/faq). The page also has a light and dark theme, a cookie notice, and a menu to jump between sections.

## How it's built

The site is a static [Astro 7](https://astro.build) build: HTML, CSS, and JavaScript, with no UI framework and no server. [Tailwind CSS v4](https://tailwindcss.com) uses the same sage-and-cream tokens as the app, with Outfit and Figtree. Light and dark themes remap those tokens under `html.dark`.

Motion is [GSAP](https://gsap.com/) with ScrollTrigger. If the visitor prefers reduced motion, sections stay in normal document flow. Screenshots are resized at build time. [PostHog](https://posthog.com/) on the EU cloud stays off until cookies are accepted. That consent cookie is shared with the app, and session recording is off. Pages ship with a canonical URL, Open Graph, a sitemap, and JSON-LD.

## Run it locally

You need [Node.js 22.12](https://nodejs.org/) or later.

```bash
git clone https://github.com/JorgeSerranoP/verteae-landing.git
cd verteae-landing
npm ci
cp .env.example .env
```

The example file is enough to view the page. In development the server stops if `PUBLIC_POSTHOG_PROJECT_TOKEN` or `PUBLIC_POSTHOG_HOST` is missing. For a real project, set the host to `https://eu.i.posthog.com`. Events are sent with a real token, and only after the visitor accepts cookies. This is the same PostHog project as the app.

```bash
npm run dev
```

Then open [http://localhost:4321](http://localhost:4321).

`npm run build` writes the site to `./dist/`. `npm run preview` serves that build.

## Scripts

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Dev server at http://localhost:4321           |
| `npm run build`        | Static build in `./dist/`                     |
| `npm run preview`      | Serve the production build                    |
| `npm test`             | Day-schedule and sun-arc tests                |
| `npm run format`       | Write Prettier formatting                     |
| `npm run format:check` | Check formatting without writing              |
| `npm run lint`         | ESLint                                        |
| `npm run check`        | `astro check` for types and Astro diagnostics |
| `npm run verify`       | Format check, lint, and `astro check`         |
| `npm run astro`        | Astro CLI                                     |
| `npm run prepare`      | Point git hooks at `.githooks/`               |

GitHub Actions runs `verify`, `test`, and `build` on pushes and pull requests to `main`.

Installing dependencies sets the git hooks in `.githooks/`: Prettier on commit, and `verify` before a push to `main`.

## In the repo

```
src/pages/         home, privacy, terms, FAQ
src/components/    page sections, phone, lightbox, cookie notice
src/data/          Spanish copy and screenshot captions
src/scripts/       scroll motion, theme, analytics
public/            favicon, OG image, fonts
```

Deeper notes live next to the code, not in this page:

|                                                  |                                         |
| ------------------------------------------------ | --------------------------------------- |
| [AGENTS.md](./AGENTS.md)                         | Commands, architecture, and conventions |
| [DESIGN.md](./DESIGN.md)                         | Visual system, shared with the app      |
| [docs/landing-guion.md](./docs/landing-guion.md) | Scroll storyboard                       |

## License

All rights reserved. Copyright Jorge Serrano. See [LICENSE](./LICENSE).

The source, the copy, the design, and the product screenshots are not licensed for reuse.
