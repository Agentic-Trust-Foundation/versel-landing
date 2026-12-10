# Agentic Hub V6 — Preview QA (2026-12-10)

## Deployment scope and shared repository safety
- **Preview-only**: `dpl_5vSryBNFTP8ZR7vngE67Gh9PYr4c` — `READY`.
- Project ID: `prj_LmmisnSxjdE23nn3l3H31BYjR28s` (`agentic-hub-website`), not any second landing project.
- Working branch: `agentic-hub-v6-provider-trust-preview`, forked from exact frozen V5 commit `b2b6714d0f21fa1f29a06a897ad3752de7bc46c1`.
- **Production was not promoted.** V5 production remains the main site.
- `main`, `archive/` and other landing branches were not edited.
- The second landing's exact Git ref and Vercel project are not identified; treat as reserved.

## Functional browser checks
Playwright Chromium on desktop **1365×900** and touch-mobile **390×844**, through a short-lived Preview access link:
- [x] “No Pain. All Gain.” Hero is preserved.
- [x] New `#provider-readiness` section and navigation are present.
- [x] V5 public espresso snapshot shows five records; selecting one populates Provider evidence panel.
- [x] Source type correctly reads `PUBLIC MENU SNAPSHOT · OBSERVED EARLIER`.
- [x] Original HTTPS source link preserved.
- [x] Record is explicitly `DISCOVERY ONLY · NOT ORDER-READY`.
- [x] Gate states: published record inspected; provider conditions not verified; user has not approved; Wallet not connected; no receipt.
- [x] Provider / Trust / Agent Wallet tabs work and update explanatory text with accessible `aria-pressed`.
- [x] Reset clears selected evidence and source.
- [x] Fictional demo is explicitly identified; its source link stays hidden.
- [x] No checkout, request-to-order, payment or Wallet transaction buttons exist in this section.
- [x] No JavaScript page errors, failed network requests, missing anchor targets or horizontal overflow in tested viewports.
- [x] Readiness panel anchor position stays below the sticky reading rail on desktop and mobile.

## API smoke checks
- `GET /api/hub/offers?query=espresso` with no approved upstream → **503** `live_hub_endpoint_not_configured`.
- `POST /api/hub/offers?query=espresso` → **405** `method_not_allowed`.
- Static CSS and JS → **200**, as did the public menu snapshot.
- Server adapter was additionally hardened to **require** a pinned `HUB_SEARCH_ALLOWED_HOST` whenever an upstream `HUB_SEARCH_ENDPOINT` is supplied.
- No Hub write or Wallet API credentials are used by the public browser.

## Performance (Lighthouse lab, NOT field data)
| Metric | Desktop, provided network | Mobile, simulated throttling |
| --- | ---: | ---: |
| Performance | 100/100 | 91/100 |
| Accessibility | 100/100 | 100/100 |
| LCP | 0.4 s | 2.1 s |
| CLS | 0 | 0 |
| Total Blocking Time | 0 ms | 280 ms |

Actual p75 LCP/INP/CLS and retention require approved real-user analytics. Lighthouse scores are not field results.

## Remaining integration dependencies
- [ ] Verify and explicitly approve the second landing's Git path/ref and Vercel project, and define ownership/release rules.
- [ ] Configure a reviewed **read-only Hub HTTP catalog endpoint** and its exact hostname and public output schema; ChatGPT MCP connection is not a public-site credential.
- [ ] Identify a genuine, currently eligible Provider with real `provider_id`, `service_id`, `offer_id` and current service menu; public menu snapshots do not qualify.
- [ ] Have Trust/Wallet owners review signed quote, owner confirmation, idempotency, exact request mapping and posted proof before implementing any order.
- [ ] Real-device Safari/Android and licensing audit for inherited Webflow template assets.
- [ ] Keep V6 as Preview until authorization and product acceptance; **do not create a checkout** from a public menu record.

Read [PROVIDER_TRUST_V6.md](PROVIDER_TRUST_V6.md) and [SHARED_REPO_LANES.md](SHARED_REPO_LANES.md).