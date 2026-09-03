---
version: alpha
name: Verteae — Marketing Landing
description: Calm, minimalist marketing site for the Verteae posture & mobility wellness app. Sage & Cream palette, soft modern typography, generous whitespace. Shares brand tokens with the product app.

colors:
  primary: '#5B775F'
  primary-fg: '#F8F5EE'
  secondary: '#D4DCCB'
  secondary-fg: '#3F4A41'
  tertiary: '#B5C4AC'
  neutral: '#F8F5EE'
  surface: '#F2EEE2'
  surface-soft: '#E6E8D6'
  card: '#FCFAF3'
  on-surface: '#383E36'
  muted: '#E9E7DC'
  muted-fg: '#5F6B5D'
  border: '#DEDDD0'
  ring: '#5B775F'
  error: '#B8523F'
  error-hover: '#AD4E3C'
  primary-hover: '#577156'
  muted-hover: '#E2E0D4'
  shadow-soft: '0 2px 8px rgba(56,62,54,0.05), 0 8px 48px rgba(56,62,54,0.09)'

colors-dark:
  primary: '#7FA383'
  primary-fg: '#222720'
  secondary: '#2E3830'
  secondary-fg: '#C4D4C0'
  tertiary: '#3D4F3E'
  neutral: '#1A1F1A'
  surface: '#222720'
  surface-soft: '#2A2F28'
  card: '#2A2F29'
  on-surface: '#E8E4D8'
  muted: '#2F342E'
  muted-fg: '#909E8D'
  border: '#3A3F39'
  ring: '#7FA383'
  error: '#E47868'
  error-hover: '#C05544'
  primary-hover: '#739777'
  muted-hover: '#383D38'
  shadow-soft: '0 4px 24px rgba(0,0,0,0.35)'

typography:
  display-xl:
    fontFamily: Outfit
    fontSize: 68px
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Outfit
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.02em
  display:
    fontFamily: Outfit
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Outfit
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.02em
  title:
    fontFamily: Outfit
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.3
  body-lg:
    fontFamily: Figtree
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.14em

rounded:
  sm: 8px
  md: 14px
  lg: 20px
  xl: 28px
  2xl: 36px
  full: 9999px

spacing:
  base: 16px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 72px
  gutter: 20px
  margin: 20px

components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.primary-fg}'
    rounded: '{rounded.xl}'
    padding: 16px
    typography: '{typography.label}'
  button-primary-hover:
    backgroundColor: '#577156'
  button-secondary:
    backgroundColor: '{colors.secondary}'
    textColor: '{colors.secondary-fg}'
    rounded: '{rounded.full}'
    padding: 16px
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.on-surface}'
    rounded: '{rounded.full}'
    padding: 12px

icons:
  library: heroicons
  source: https://heroicons.com
  variant-default: outline
  size-default: 24px
  color: currentColor
---

# Verteae — Design System (Marketing Landing)

## Overview

Verteae is a posture & mobility wellness product. This document covers the
**public marketing landing** (Astro, static). Tokens match the product app at
https://app.verteae.com so brand stays consistent across surfaces.

The landing should feel **calm, minimalist, premium and unhurried** — closer to
a meditation brand than a fitness tracker. No gamification language, no loud
colors, no dashboard clutter in the first viewport.

UI copy is **Spanish (es-ES)**. Agent and design docs are English.

Canonical token implementation: `src/styles/global.css` (`@theme`).

## Colors

The palette is a **Sage & Cream** system rooted in warm off-white surfaces and
a single muted sage accent. Low saturation so the UI never competes with the
message.

- **Primary — Sage (#5B775F):** the only color for primary CTAs. Used sparingly.
- **Secondary — Soft Sage (#D4DCCB):** secondary buttons, gentle fills.
- **Tertiary — Mid Sage (#B5C4AC):** subtle accents.
- **Neutral / Background — Cream (#F8F5EE):** the base canvas.
- **Surface (#F2EEE2) & Card (#FCFAF3):** tonal layers instead of heavy shadow.
- **On-surface — Deep Sage Ink (#383E36):** primary text. Never pure black.
- **Muted Foreground (#5F6B5D):** captions, supporting copy. WCAG AA on surface tokens.
  Utility: `text-muted-fg` (token `--color-muted-fg`).
- **Error (#B8523F):** reserved for destructive confirmation (rare on marketing).
- **Hover:** subtle tonal shifts — `primary-hover (#577156)`, `muted-hover (#E2E0D4)`,
  `error-hover (#AD4E3C)`. Interactive elements only.

Foreground tokens use the `-fg` suffix (`primary-fg`, `secondary-fg`, `muted-fg`),
matching CSS custom properties and Tailwind utilities.

A dark mode mirror exists — see [Dark Mode](#dark-mode) below.

## Typography

Two-font system (utilities map to `@theme` text tokens):

- **Display & headlines — Outfit (500):** brand name, section titles. Negative
  tracking via `tracking-display` / `tracking-headline` (`-0.02em`).
- **Body & UI — Figtree (400 / 500):** supporting sentences, labels, buttons.
- **Caps labels — Figtree (600, `tracking-caps` 0.14em):** rare section eyebrows only.

Scale (CSS → utility):

| Token                             | Size           | Use                             |
| --------------------------------- | -------------- | ------------------------------- |
| `display-xl`                      | 68px           | Hero brand (`BrandLockup` hero) |
| `display-lg`                      | 56px           | Large brand lockup              |
| `display`                         | 40px           | Section titles (chapter `h2`)   |
| `headline-lg`                     | 32px           | Large headlines / scene titles  |
| `headline-md`                     | 22px           | Mid headlines / step titles     |
| `title`                           | 18px           | Smaller titles                  |
| `body-lg` / `body-md` / `body-sm` | 17 / 16 / 14px | Body                            |
| `label` / `label-caps`            | 14 / 14px      | UI labels                       |

Never use serif. Never mix more than two weights per section. Body copy never
below 14px.

## Layout (landing)

Marketing pages are **desktop-and-mobile**, not a 480px app column. Prefer a
single calm composition in the first viewport:

- Brand (hero-level), one headline or short line, one supporting sentence,
  one CTA group, one dominant visual when imagery exists.
- Do **not** pack stats, pricing cards, feature grids, or promo chips into the
  first viewport.
- Spacing scale: strict 4 / 8 / 16 / 24 / 32 / 48 / 72 px.
- Whitespace is a feature — never fill empty space just because it exists.

## Elevation & Depth

Depth via **tonal layers**, not stacked shadows:

1. `neutral` (cream) — canvas
2. `surface` — grouped sections
3. `card` — interactive or raised surfaces

Use `shadow-soft` for floating surfaces only — diffuse, low-opacity,
sage-tinted in light; deeper in dark (`0 4px 24px rgba(0,0,0,0.35)`).
Never harsh pure-black shadows stacked for hierarchy.

## Shapes

Soft and rounded. Use token radii only:

- `sm` 8 · `md` 14 · `lg` 20 · `xl` 28 · `2xl` 36 · `full` for pills
- Primary CTAs: `rounded-xl` with cream text on sage
- Never mix sharp and rounded corners in the same view
- **No arbitrary** `rounded-[...]` classes

## Buttons (marketing)

- **Primary:** `bg-primary text-primary-fg rounded-xl` — main CTA to the app
- **Secondary:** `bg-secondary text-secondary-fg rounded-full`
- **Ghost:** transparent, `text-on-surface` or `text-muted-fg`
- Hover with `hover:bg-primary-hover` (token), 150ms ease, no bounce
- Minimum comfortable tap target (~48×48)

## Icons

Inline **Heroicons** outline SVGs from [heroicons.com](https://heroicons.com).
Do **not** add the `heroicons` npm package.

- `stroke-width="1.5"`, usually `class="h-6 w-6"`
- Color via `currentColor` / parent `text-*`
- Decorative SVGs: `aria-hidden="true"`
- Icon-only controls: accessible name on the control, not the SVG

## Dark Mode

All design tokens are overridden under the `.dark` class on `<html>`. The
palette shifts to deep sage greens with a softened, lighter sage accent so it
never glows against dark backgrounds.

- Neutral canvas: `#1A1F1A` — surface: `#222720` — card: `#2A2F29`
- Primary (active/CTA): `#7FA383` (lighter, desaturated)
- Primary foreground: `#222720` (deep ink on sage fills — cream fails contrast in dark mode)
- On-surface text: `#E8E4D8` — muted text: `#909E8D`
- Hover states darken slightly from base (never lighten): `primary-hover (#739777)`,
  `muted-hover (#383D38)`, `error-hover (#C05544)`
- Shadow deepens: `0 4px 24px rgba(0,0,0,0.35)`

Implementation rules:

- **Never use `dark:` Tailwind utilities.** CSS custom properties are redefined
  under `html.dark { ... }` in `src/styles/global.css`; all token classes adapt
  automatically.
- Toggle lives in the viewport HUD (`ViewportChrome`), top-right. First visit
  follows `prefers-color-scheme`; after a click, persist `verteae-theme`.
- A blocking inline script in `Layout` applies `html.dark` before first paint.
- Click uses `document.startViewTransition()` with the same S-curve sweep as
  the product app (`theme-transition-to-dark` / `theme-transition-to-light`).
  Skipped when `prefers-reduced-motion` is on or the API is missing.

## Color scheme

`Layout` sets `<meta name="color-scheme" content="light dark">`. CSS `color-scheme`
follows the active theme (`light` on `html`, `dark` on `html.dark`).

Do **not** use `dark:` Tailwind utilities. Tokens remap under `html.dark` in
`src/styles/global.css`; semantic classes (`bg-primary`, `text-on-surface`) adapt
on their own.

Theme preference: first visit follows `prefers-color-scheme`; a toggle click
persists `light` | `dark` in `localStorage` key `verteae-theme`. An inline script
in `Layout` applies `html.dark` before first paint.

Viewport chrome (`ViewportChrome`) is a `fixed inset-0` HUD. On the landing:
chapter jump submenu in the top-left corner; theme toggle in the top-right.
On document pages (privacy, terms, FAQ) the chapter menu is replaced by a home
control; the theme toggle stays. `pointer-events-none` on the overlay so scroll
and clicks pass through except the controls.

## Token rules (hard)

- Semantic utilities only: `bg-primary`, `text-on-surface`, `rounded-xl`, etc.
- **Never** raw hex in templates (`bg-[#...]`, `text-[#...]`)
- **Never** arbitrary radii (`rounded-[...]`)
- **Never** `dark:` utilities — override tokens on `html.dark` instead
- Prefer `shadow-soft` for floating surfaces
- Tokens live in `src/styles/global.css` (`@theme { ... }` + `html.dark { ... }`)

## Do's and Don'ts

- **Do** keep one primary sage action per viewport — usually “Abrir la app” /
  similar CTA to https://app.verteae.com
- **Do** lead with the **Verteae** brand name as a hero-level signal
- **Do** use tonal layers for hierarchy
- **Do** write Spanish copy in a calm, human tone
- **Do** treat whitespace as content

- **Don't** build a dashboard-style first viewport (stats, cards, chip rows)
- **Don't** use purple AI gradients, glow stacks, or pure black/white
- **Don't** use red/orange except destructive confirmation
- **Don't** invent SSR, backends, or analytics unless asked
- **Don't** exceed two font weights per section
