# auth.md

This origin (`https://verteae.com`) is the Verteae marketing landing — a static site with no public HTTP API and no agent registration surface.

## Audience

Agents gathering brand or product context for Verteae. There is nothing to authenticate against on this origin.

## Registration

Agent registration is **not supported** on `verteae.com`. There is no registration endpoint (`register_uri` / `POST /agent/identity` or equivalent), no claim ceremony, and no credential issuance.

Do not probe `POST /agent/auth` or invent token flows against this host. Public discovery documents are the source of truth:

- Site summary: https://verteae.com/llms.txt
- Agent index: https://verteae.com/.well-known/agent-index.json
- Agent skills: https://verteae.com/.well-known/agent-skills/index.json
- API catalog: https://verteae.com/.well-known/api-catalog

## Credentials

This origin issues no access tokens, API keys, or identity assertions. Pages are public and unauthenticated. OAuth Protected Resource Metadata and Authorization Server metadata are intentionally unpublished here because there is no protected resource and no issuer.

## Human access to the product

People open the Verteae web app in the browser (no agent-mediated signup on this landing):

- App: https://app.verteae.com/
- Privacy: https://verteae.com/privacidad
- Terms: https://verteae.com/terminos
- FAQ: https://verteae.com/faq
