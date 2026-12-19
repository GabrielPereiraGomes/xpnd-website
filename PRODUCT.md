# PRODUCT.md — XPND (`xpnd.company`)

## Mission & Positioning
XPND delivers practical, private AI infrastructure, automated daily workflows, and custom hands-on team training for established companies (3–30 people) globally and in Brazil.

## Language & Routing Architecture
- `/` (Root): **English (`en`)** — Canonical default landing page for global decision makers.
- `/pt`: **Portuguese (`pt-BR`)** — Full native Portuguese experience accessible via the Brazil flag switcher in header and footer.
- `/api/diagnostic` & `/api/health`: Free Cloudflare Worker endpoint (`worker/index.ts`) routing intake forms to `contato@xpnd.company` via Resend Free Tier (`3,000 emails/mo`, `100/day`).
- `/c/*`: Unlisted client deliverables pipeline (`noindex, nofollow, noarchive, nosnippet`), strictly untouched.
- Note: Free Academy course pages are staged in `archive/academy_wip/` while video courses are in production.

## Brand & Commercial Guardrails
- Brand wordmark always uppercase **`XPND`** (`XPND.COMPANY` exclusively for domain, official emails, and hero signature).
- Zero technical hype or AI jargon on commercial pages; clear business outcomes (hours saved, workload reduction, isolated memory, GDPR & LGPD-ready governance, personalized team training).
- Direct consultation channels: 45-minute 1-on-1 diagnostic form (`contato@xpnd.company`) + WhatsApp (`+55 47 99124-7390`).
- Specialist leadership anchored in real AI implementation, growth systems, OnChain/Brazil & global operations, without personal side-business clutter.
