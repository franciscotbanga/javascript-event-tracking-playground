# javascript-event-tracking-playground

Six self-contained pages, each demonstrating a TikTok pixel installation scenario that comes up in a Brazilian advertiser's site. Open one, click the buttons, watch the pixel call shape in the inspector. The scenarios are the ones I'd actually walk a developer through during an implementation call.

## Why this exists

The diagnostic server (Repo 01) tells you what's wrong with an event AFTER it fires. This playground shows you the install patterns that produce those events in the first place. It's the "show me what good and bad pixel code looks like" companion.

## Scenarios

| # | Page | What it demonstrates | Common ticket it solves |
|---|------|----------------------|-------------------------|
| 01 | [Vanilla install](public/scenarios/01-vanilla.html) | Baseline correct install in `<head>` | "Where do I put the pixel?" |
| 02 | [GTM install pattern](public/scenarios/02-gtm.html) | Pixel via Google Tag Manager with dataLayer | "Our team manages tags through GTM only" |
| 03 | [Single-page app (SPA)](public/scenarios/03-spa.html) | Route changes need explicit `ttq.page()` calls | "Why am I only seeing one PageView per session?" |
| 04 | [LGPD consent gating](public/scenarios/04-consent.html) | Pre-consent vs post-consent firing | "Lawyer says we can't fire pixel until banner is accepted" |
| 05 | [Multi-pixel collision](public/scenarios/05-multi-pixel.html) | Two pixels firing at once doubles every event | "TikTok shows 2× my actual conversions" |
| 06 | [Hashed PII via pixel](public/scenarios/06-pii-hashing.html) | Sending hashed identify info from the browser | "How do I improve match rate?" |

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3031 — landing page lists all scenarios.

Each scenario page has:
- The actual install code (visible, copy-pasteable)
- "Fire test event" buttons
- A console-style readout showing the exact `ttq.track()` payload that fired
- A note explaining the failure mode if you do it wrong

## How I'd use it on a ticket

| Ticket | Scenario to share |
|---|---|
| "Where do I install the pixel?" | 01 |
| "How do I integrate with our GTM?" | 02 |
| "PageViews look weird on our React app" | 03 |
| "Compliance asked about LGPD" | 04 |
| "Why are my conversions doubling?" | 05 |
| "Match rate is 30%, how do I improve it?" | 06 |

## Honest scope

These pages use a fake `ttq` stub that logs but doesn't actually send to TikTok. To wire to a real TikTok pixel, swap the stub at the top of each scenario page for the real loader script. The CALL SHAPES are identical, so the install code on each page is exactly what an advertiser would deploy.

What's not here:
- Server-side companion events for each scenario (lives in Repo 01 + Repo 04)
- A11y audit of the consent banner pattern (separate concern)
- Pixel for the Mobile App SDK (mobile lives in Repo 06)

## Companion repos

- [events-api-diagnostics-server](../01-events-api-diagnostics-server) — diagnose, audit, forward events
- [shopify-webhook-to-purchase-event-mock](../04-shopify-webhook-to-purchase-event-mock) — server-side equivalent
- [advertiser-technical-discovery-playbook](../02-advertiser-technical-discovery-playbook) — TPS playbook
