---
applyTo: 'src/**/*.{astro,css,ts,js}'
description: 'Verteae design system rules — use when building landing UI, styling, or Astro templates'
---

# Verteae Design System — Coding Rules

Reference: [DESIGN.md](../../DESIGN.md) for the full token specification.

## Do

- Use `Outfit` (`font-display`) for headings and brand; `Figtree` (`font-body`) for body and labels
- Use semantic token utilities only (`bg-primary`, `text-on-surface`, `rounded-xl`, `shadow-soft`, …)
- Keep generous whitespace — spacing base 16px, marketing pages may use wider layouts than the app
- Use token radii: `rounded-sm` / `md` / `lg` / `xl` / `2xl` / `full` — **no** `rounded-[...]`
- Primary CTAs: sage pill with cream text linking to https://app.verteae.com when appropriate
- Inline Heroicons with `stroke-width="1.5"`; decorative SVGs need `aria-hidden="true"`
- UI copy in Spanish (`es-ES`)

## Do Not

- Do not use colors outside the DESIGN.md palette or raw hex in templates
- Do not use `dark:` Tailwind utilities — remap tokens under `html.dark` in `global.css`
- Do not use arbitrary color/radius classes (`bg-[#...]`, `text-[#...]`, `rounded-[...]`)
- Do not add React/Vue/Svelte or SSR adapters unless explicitly requested
- Do not invent dashboard clutter (stats strips, card grids, promo chips) in the first viewport
- Do not add the `heroicons` npm package
