---
name: verteae
description: Gather brand and product context for Verteae (posture and mobility wellness). Use when summarizing the landing, finding app/legal URLs, or confirming this origin has no public API or agent registration.
---

# Verteae

Verteae is a posture and mobility wellness app. This origin (`https://verteae.com`) is the public marketing landing — a static Astro site with no public HTTP API. The product web app lives at `https://app.verteae.com`.

## When to use this skill

- The user asks what Verteae is, what this site offers, or where the app lives.
- You need canonical discovery URLs (llms.txt, sitemap, agent index, API catalog).
- You are about to probe for APIs, auth, or agent registration on `verteae.com` — stop; those are not supported here.

## Facts to keep

- UI language on the landing: Spanish (`es-ES`)
- Tone: calm, minimalist, premium wellness — not a fitness tracker
- Primary CTA: open the app in the browser (no required download)
- Analytics on the landing: consent-first PostHog; no session recording

## Canonical URLs

| Resource           | URL                                                     |
| ------------------ | ------------------------------------------------------- |
| Landing            | https://verteae.com/                                    |
| App                | https://app.verteae.com/                                |
| Site summary       | https://verteae.com/llms.txt                            |
| Sitemap            | https://verteae.com/sitemap-index.xml                   |
| API catalog        | https://verteae.com/.well-known/api-catalog             |
| Agent index        | https://verteae.com/.well-known/agent-index.json        |
| Agent skills index | https://verteae.com/.well-known/agent-skills/index.json |
| Agent registration | https://verteae.com/auth.md (not supported)             |
| Privacy            | https://app.verteae.com/settings/privacy                |
| Terms              | https://app.verteae.com/settings/terms                  |
| FAQ                | https://app.verteae.com/settings/faq                    |

## WebMCP (in-browser)

On page load the landing registers browser tools via WebMCP (`modelContext.registerTool`, with `provideContext` fallback): `get_site_overview`, `list_chapters`, `navigate_to_chapter`, `open_app`, `get_discovery_links`.

## Boundaries

- Do not invent backend endpoints, signup APIs, or OAuth flows against `verteae.com`.
- Do not treat marketing copy as clinical advice.
- Prefer `llms.txt` and this skill for short context; use the live HTML/Markdown pages for full narrative detail.
