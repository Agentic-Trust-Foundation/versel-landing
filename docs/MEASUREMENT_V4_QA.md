# Agentic Hub V4 — measurement preview QA
**Date:** December 10, 2026
**Candidate branch:** `agentic-hub-v4-measurement`
**Candidate revision:** `db7c534dcc23e8aa572e274ce591d0d10df0a2ad`
**Vercel Preview:** `dpl_CLm8debvVbFzcmkcUTfeFMvohJHM` — READY
**Protected baseline:** `snapshot-agentic-hub-2026-12-10-v3-engagement-release`

## Automated functional checks (Playwright Chromium)
Tested desktop 1350×900 and mobile 390×844 with touch emulation.

- [x] No Pain. All Gain. headline unchanged.
- [x] Two-question comprehension quiz rendered on desktop/mobile.
- [x] Submit disabled before answers; enabled after both questions answered.
- [x] Correct answers produce score 2/2 and explanatory feedback.
- [x] A `comprehension_checked` event with numeric score 2 was dispatched locally.
- [x] Reset clears feedback.
- [x] Default analytics = off and uses no tracking scripts.
- [x] Preview opt-in does not load analytics or speed-insights scripts and reports Preview mode.
- [x] Opt-out sets local preference to "no".
- [x] No unexpected JavaScript page errors.
- [x] All in-page anchor targets exist and there are no duplicate HTML ids.
- [x] No horizontal overflow at desktop or 390px mobile widths.
- [x] Responsive quiz/preferences screenshot captured in isolated test browser.

## Lighthouse lab results
These results are for **lab emulation**, not real-user field data. Vercel Preview under temporary protected-access authorization was used. Browsers and network settings are controlled by the local Lighthouse environment.

| | Desktop (provided network) | Mobile (simulated throttling) |
| --- | ---: | ---: |
| Performance | 100/100 | 93/100 |
| Accessibility | 100/100 | 100/100 |
| Largest Contentful Paint | 0.4 seconds | 2.5 seconds |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 0 ms | 110 ms |

INP is a **field metric**, not collected by this Lighthouse report. Do not equate these lab runs to field p75 thresholds.

## Privacy and operational limitations
- All test traffic was on preview and no optional Web Analytics or Speed Insights requests were sent.
- Analytics starts only after explicit visitor opt-in and only on canonical production hostname; provider dashboard enabling is a separate operator action.
- Vercel custom events may require Pro/Enterprise; don't claim event storage or baseline metrics until a real dashboard confirms ingestion.
- Operator must review Vercel data retention, legal requirements and privacy notice before expanding collection.
- Before running A/B tests, establish a baseline and informed, consent-based measurement. The V4 experiment is prepared but not active.
- Real-device Safari/Android checks, Webflow asset rights and field Core Web Vitals still require separate validation.

See [MEASUREMENT_V4.md](MEASUREMENT_V4.md) for the operator setup and event allow-list.
