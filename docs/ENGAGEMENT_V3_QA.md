# Agentic Hub V3 — QA and release acceptance
Date: 2026-12-10

## Functional acceptance

**Deployment checked:** preview `dpl_G965DtLA3prXs1UzMqDP99P9dAzt` (includes final font-loading and scroll refinements).

Browser: Playwright / Chromium (Chrome for Testing v159), Vercel sandbox.
Desktop: 1350×900. Mobile: 390×844, touch emulation.

- [x] Hero shows “No Pain. All Gain.”
- [x] Guiding CTA opens early coffee experience.
- [x] Five-stage sample proceeds: intent → discovery → comparison → approval → result.
- [x] Fictional café can be selected and explicitly approved.
- [x] The simulated receipt clearly states no order/payment was made.
- [x] GO tabs respond to keyboard arrow navigation.
- [x] Before/After toggles respond to pointer and keyboard activation.
- [x] Ecosystem Trust selection reveals input, role and output.
- [x] Use Case buttons route to selected GO scenario.
- [x] Story visualization updates to “Approval • 4 of 5” at the fourth step on desktop and mobile.
- [x] Touch interactions and reduced-motion media query tested on mobile.
- [x] Explicit motion pause applied a document-level control.
- [x] No duplicate HTML IDs, missing anchor targets or unbalanced basic HTML tags.
- [x] No uncaught JavaScript page errors in tested journeys.
- [x] Six Webflow image occurrences loaded successfully with responsive image variants.
- [x] No horizontal overflow at 390px mobile viewport.

## Lighthouse lab results
These are **lab tests, not field Core Web Vitals**. Both tests used Chrome headless and the Vercel Preview environment. Conditions vary by emulator and should not be marketed as real visitor experience.

| Metric | Desktop (1350×900, provided network) | Mobile (390×844, simulated Lighthouse throttling) |
| --- | ---: | ---: |
| Performance score | 96/100 | 93/100 |
| Accessibility score | 100/100 | 100/100 (separate provided-network mobile run) |
| Largest Contentful Paint | 1.0 s | 2.1 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 40 ms | 220 ms |

**INP and real p75 LCP/CLS** cannot be claimed from these lab runs. Connect consent-aware analytics and collect field data before any field performance or retention claims.

A diagnostic run before switching font loading to `font-display: optional` reported CLS ≈0.121 on a mobile-sized viewport from late-loaded web fonts. After changing font-loading strategy, the final desktop and simulated mobile runs reported 0 CLS.

## Open work / observation plan
- Real traffic analytics, consent handling, retention and comprehension A/B testing: not connected; user or product team must approve measurement setup.
- Recheck font appearance and contrast after deployment on actual iOS/Safari/Android devices.
- Validate source image rights, branded illustration appropriateness and any public technical documentation before broader launch.
- Test real provider, Wallet or order integrations separately when introduced; this site remains an educational, illustrative front end.

## Rollback
V1 snapshot: `snapshot-agentic-hub-2026-12-10-v1`
V2 snapshot: `snapshot-agentic-hub-2026-12-10-v2`
V3 starting point: `snapshot-agentic-hub-2026-12-10-v3-no-pain`
Working branch: `agentic-hub-v3-engagement-15`.
