# Agentic Hub V5 — Connected Discovery QA

**Date:** December 10, 2026  
**Component:** `#connected-experience` (added after GO scenarios)  
**Builds checked:** Vercel Preview deployments under `agentic-hub-v5-connected-discovery`.  
**Protected baseline:** `snapshot-agentic-hub-2026-12-10-v4-measurement`.

## Verified upstream evidence
Hub's `search_offers(query="espresso")` returned:
- `items[]`: 0 actionable offers.
- `public_menu_matches.items[]`: 5 published merchant menu records.
- These records had `discovery_only=true`, `order_allowed=false`; availability was not verified. Some published prices were not verified.
- A five-item, attributed snapshot with original source URLs and last-seen timestamps is committed in `src/catalog-snapshot.json`.

## Verified on Vercel Preview

The Vercel project publishes files from `src/`. A serverless handler located at `src/api/hub/offers.js` initially responded 404. Moving it to **repository root** `api/hub/offers.js` exposed the route correctly.

| API request | Expected | Observed |
|---|---|---|
| GET /api/hub/offers?query=espresso without configured upstream | 503 JSON, `unconfigured` | 503 |
| GET /api/hub/offers with missing query | 400 JSON validation | 400 |
| POST /api/hub/offers?query=espresso | 405 JSON method_not_allowed | 405 |
| GET /catalog-snapshot.json | Recorded public menu snapshot | 200 |
| GET /connected-discovery.js and CSS | Static assets | 200 |

## Browser QA

Playwright Chromium on desktop **1365×900** and mobile **390×844**, including mobile touch emulation:
- [x] No Pain. All Gain. preserved.
- [x] Connected Discovery section appears with three clearly distinct data-source choices.
- [x] "Explore published menu records" renders five real, dated public-menu results.
- [x] The view explicitly displays `PUBLIC MENU SNAPSHOT · OBSERVED EARLIER` and `PUBLIC MENU · DISCOVERY ONLY`.
- [x] Result detail includes the original HTTPS source and a non-orderability disclaimer.
- [x] Clicking live search while backend unconfigured shows `LIVE CONNECTION UNAVAILABLE` and never substitutes fictional records.
- [x] Fictional mode shows two separately labeled demonstration cards only when explicitly selected.
- [x] Reset clears results and detail.
- [x] No uncaught JavaScript page errors in tested routes.
- [x] No horizontal overflow on desktop or 390px mobile.
- [x] All page anchor destinations verified.
- [x] Responsive visual screenshot reviewed for both viewports.
- [x] Read-only API method and validation boundaries verified.

## Limitations
- **No approved upstream Hub HTTP search endpoint is configured**. The public website does not automatically inherit authenticated ChatGPT MCP connectors.
- A published snapshot is *not* live inventory, price confirmation, booking availability, provider participation or proof of a functioning checkout.
- The backend adapter is disabled by default; no live fetch or transaction occurs until an administrator configures a reviewed HTTPS contract.
- Provider onboarding, Trust checks, Wallet approval and payment settlement are not implemented in the public V5 flow.
- User/location input is explicit and optional; no precise address or device location is collected automatically.
- Prior privacy/analytics gating and V4 educational sections are preserved.
- Real-device Safari/Android checks, Webflow image licensing, and consent-aware field analytics remain separate outstanding work.

## Operator work needed for a fully live search
1. Confirm a **separately approved** Hub HTTPS catalog GET endpoint and response contract. Do not copy tokens or user-specific MCP credentials into browser code.
2. Set `HUB_SEARCH_ENDPOINT` on Vercel. Optionally require `HUB_SEARCH_ALLOWED_HOST` and a narrowly scoped `HUB_SEARCH_READ_TOKEN` server-side.
3. Validate `items[]` vs `offers[]` vs `public_menu_matches.items[]` with that HTTP API. The adapter rejects unknown schemas.
4. Retest live freshness, no-order guarantees, availability disclaimers and malformed data before enabling production connectivity.
5. Keep payments disabled until separate Trust and independent Wallet authority are proven end-to-end.

## Final responsive and performance lab checks

After reordering the buttons to prioritize previously observed public data and fixing cancellation of an in-flight snapshot load, Playwright tests were repeated on **1365×900 desktop and 390×844 mobile**:
- Both displayed five dated merchant-menu results as `PUBLIC MENU SNAPSHOT · OBSERVED EARLIER`.
- Clicking "Check live search" returned `LIVE CONNECTION UNAVAILABLE` without any fictional substitution.
- Explicit fictional mode displayed exactly two sample cards, and Reset hid all cards.
- No uncaught JavaScript errors, broken anchor destinations or horizontal page overflow.
- Desktop and mobile section screenshots visually reviewed.

Lighthouse **lab scores** on Vercel Preview:
| Lab audit | Desktop (provided connection) | Mobile (simulated throttling) |
| --- | ---: | ---: |
| Performance | 100/100 | 94/100 |
| Accessibility | 100/100 | 100/100 |
| LCP | 0.5 s | 2.5 s |
| CLS | 0 | 0 |
| TBT | 0 ms | 70 ms |

These measurements are *not* Core Web Vitals field data. INP and true p75 performance require real visitors and consent-reviewed measurement.

