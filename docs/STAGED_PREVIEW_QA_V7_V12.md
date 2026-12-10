# Agentic Hub V7–V12 — Vercel Preview QA

**Date:** December 10, 2026  
**Project:** `prj_LmmisnSxjdE23nn3l3H31BYjR28s` (`agentic-hub-website`)  
**Preview deployment tested:** `dpl_94ndYZSkLbWAzp7isexmc1wrT3Xb`  
**Preview branch:** `agentic-hub-v7-v12-staged-preview`  
**Validated commit:** `85de6be0782318ba1e7659f8d0496bf9b96bf4f6`  
**Production:** V5 remains unchanged; no production promotion.

## Published build checks
- [x] Vercel deployment `READY`.
- [x] V7 static JavaScript `/v7-live-discovery.js` serves 200.
- [x] V8 JavaScript `/v8-provider-integration.js` serves 200.
- [x] V10 ES modules `/v10-flow.mjs`, `/v10-wallet-demo.js` serve 200, no module evaluation errors.
- [x] V10 CSS serves 200.
- [x] V7 API `/api/hub/offers?query=espresso` returns **503 unconfigured**; no fake live data.
- [x] V8 API `/api/hub/provider-menu?provider_id=a&service_id=b` returns **503 unconfigured**; no orders.
- [x] POST to V7 API is **405 method_not_allowed**.
- [x] V12 GET readiness endpoint returns 200 with **ready=false, passed=0, total=11**.

## Desktop / mobile Playwright Chrome checks
Desktop **1365×900** and touch-enabled mobile **390×844**, run against the actual protected Vercel Preview:
- [x] "No Pain. All Gain." preserved; V7/V8/V10 sections present.
- [x] Saved public merchant snapshot displays **five** previously observed, discovery-only records.
- [x] V8 service menu request stays disabled for public snapshot records (before and after opening a menu card).
- [x] V6 Provider eligibility remains "DISCOVERY ONLY · NOT ORDER-READY".
- [x] V10 mock phases advanced: INITIAL → SELECTED → REVIEWED → MOCK QUOTE READY → MOCK OWNER REVIEW → MOCK OWNER APPROVED → MOCK UNKNOWN.
- [x] Observing the **same** mock intent as still UNKNOWN did not generate another intent.
- [x] Mock posted outcome reached MOCK COMPLETED but the result explicitly reads "MOCK receipt ONLY. No purchase or transfer took place."
- [x] Reset returned to INITIAL.
- [x] V12 readiness still blocked, 0/11, during browser tests.
- [x] No uncaught JavaScript errors, failed resource requests, broken page anchor targets or horizontal viewport overflow.
- [x] Desktop/mobile screenshot reviewed; main controls and explanations remain usable.

## Negative and committed unit tests
- [x] 12/12 negative policy tests on the **deployed V10 module** passed in the Vercel sandbox: cannot skip approval, bypass cap, change intent during UNKNOWN, infer signed quote or treat mock receipt as real.
- [x] 17/17 committed Node test cases `tests/v10-wallet-safety.test.mjs` passed by fetching exact GitHub branch artifacts into the QA sandbox.
- [x] `scripts/v12-release-gate.mjs docs/V12_ATTESTATIONS_TEMPLATE.json` correctly exited **2 (BLOCKED)** with 0/11 requirements verified.

## Lighthouse lab performance (NOT real-user field data)
Lighthouse Chromium on protected Preview:

| Metric | Desktop, provided connection | Mobile, simulated connection |
| --- | ---: | ---: |
| Performance | 99/100 | 75/100 (repeat 81/100) |
| Accessibility | 100/100 | 100/100 (first mobile run) |
| LCP | 0.7 seconds | 2.4 seconds |
| CLS | 0 | 0 |
| Total Blocking Time | 40 ms | 810 ms (repeat 520 ms) |

**Mobile performance needs optimization before Production.** Heavy GSAP/ScrollTrigger evaluation and style/layout tasks were observed on the simulated slower CPU. Lighthouse results vary; none of these numbers constitute field p75 LCP/INP/CLS. Keep mobile optimization a release gate.

## Remaining real-world blockers
1. The second landing's exact repository path/ref and Vercel ownership have not been independently confirmed; shared-repo main and other landing were not modified.
2. There is no verified approved upstream Hub HTTP GET catalog endpoint configured.
3. No real participating Provider offer and current service menu have been connected to this public site.
4. The V9 capability descriptor is not an implemented MCP or A2A server.
5. The V10 interaction is an **offline mock**; no real Wallet owner authorization, quote signing, posted proof or payment exists.
6. Privacy, external Webflow asset licensing, security review, real-device Safari/Android, field metrics and written production authorization remain pending.

## Release decision
**PREVIEW ACCEPTED FOR EDUCATIONAL TESTING. PRODUCTION RELEASE BLOCKED.** The V12 gate correctly prevents claiming readiness. No real order, reservation, money movement, or externally authorized service action was executed.
