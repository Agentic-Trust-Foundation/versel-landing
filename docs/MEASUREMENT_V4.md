# Agentic Hub — V4 measurement readiness (December 10, 2026)

## Goal
Measure whether visitors understand the Agentic Hub model, complete meaningful demo journeys, and choose a relevant next step. Do not equate time-on-page with value, and do not claim retention growth before real data.

## Implemented
- An optional, locally scored **two-question comprehension check** appears after the Trust & Evidence sections. It asks what the Hub is and who authorizes consequential actions.
- The check works without analytics and does **not** store individual question answers, typed text, identifiers, payment or booking data.
- The existing `agentichub:engagement` CustomEvent contract remains active in memory.
- A visible "Optional measurement preferences" control lets each visitor explicitly opt in or opt out. Default = off. Preference in localStorage is used solely to remember this choice.
- If opted in **on canonical production host only**, the adapter attempts to load Vercel's cookie-free Web Analytics and Speed Insights scripts. If dashboard features are not enabled, it reports unavailability instead of fabricating data.
- The adapter only forwards allow-listed event names and allow-listed, short categorical properties. No free text, user IDs, query strings, hashes or detailed URL parameters are sent by the custom event adapter. The analytics page URL is stripped of query/fragment in its beforeSend hook.
- When a visitor turns optional measurement off, the page reloads to remove any scripts already loaded. Previously processed events cannot be withdrawn.
- No analytics scripts run on preview deployments, even if a visitor previously opted in.

## Consent / compliance boundaries
- The opt-in is **voluntary**; no analytics is loaded before opt-in by this feature.
- Vercel Analytics is documented as anonymized and cookie-free; that does not remove the need for a privacy-law assessment for the target geography.
- The website must publish an adequate privacy notice and identify the Vercel provider and data processing purposes before collecting actual visitors' opt-ins.
- Retention, data residency and legal basis must be reviewed against the team's Vercel plan and local law; no retention duration is promised here.
- No data is forwarded to a custom API, ad platform or unreviewed external endpoint.
- Vercel custom events require plan support (according to Vercel documentation, Pro or Enterprise); script availability alone is not proof that custom events are being stored.

## Vercel operational setup — owner action required
1. Open project: https://vercel.com/ardindokhts-projects/agentic-hub-website
2. Enable **Web Analytics** in the project Analytics tab.
3. Enable **Speed Insights** in the project Speed Insights tab. Verify plan-specific billing before enabling.
4. Verify `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js` resolve on the deployed project. New Vercel deployments may use project-specific randomized routes.
5. On the canonical site only, opt in under the comprehension section, then verify the network requests and dashboard analytics.
6. Confirm whether custom events are supported by the plan. If not, keep the events in-browser, or explicitly select a different consent-reviewed service.
7. Record privacy notice, processing contract, retention and operator contact before public data collection.

## Allowed event contract
All events sent over the optional adapter must be chosen from:
`read_depth`, `guided_demo_started`, `guided_demo_completed`, `audience_path_selected`, `story_stage_viewed`, `ecosystem_node_selected`, `before_after_selected`, `use_case_selected`, `cta_selected`, `sample_option_selected`, `sample_approved`, `sample_cancelled`, `motion_preference`, `comprehension_checked`.

Allowed properties: `percent`, `result`, `audience`, `stage`, `node`, `mode`, `scenario`, `cta`, `option`, `off`, `score`. Values are finite numbers bounded to 0–100, booleans, or short alphanumeric category tokens.

**Do not store raw questions/answers, contact details, location, URLs containing query strings, wallet information, payment records or session fingerprints**.

## Experiments — design only, NOT live
Keep the approved **No Pain. All Gain.** headline unchanged.
- Control supporting line: "Less effort. More done."
- Candidate supporting line: "One request. Clear choices. You approve."
- Primary outcome: proportion who correctly explain Hub + human approval (two-question score).
- Guardrails: guided-demo completion rate, relevant CTA activation, device-specific performance and error rate.
- Segment by acquisition source/device when legitimate analytics data supports it; randomize at session level without persistent fingerprinting only after privacy/analytics setup.
- Collect a baseline and sufficient data; use appropriate uncertainty intervals, not winner-by-small-sample.
- Feature state: **prepared-not-running** in `window.agenticHubExperiment`; nothing is randomized automatically.

## Field performance
Google's current good thresholds are p75 LCP ≤2.5 seconds, INP ≤200 ms and CLS ≤0.1. Lighthouse lab numbers alone do not measure real-user p75. Vercel Speed Insights or a consent-reviewed alternative must collect field data first.

## Unresolved external checks
- Actual iOS Safari and Android Chrome on representative devices and networks.
- Verify rights to all Webflow template assets and their use on a separate domain.
- Validate plan-specific analytics and speed-insights quotas/billing.
- Future real provider/Agent Wallet integrations are NOT part of the comprehension demo.

## Rollback
Production baseline before measurement: `snapshot-agentic-hub-2026-12-10-v3-engagement-release`, commit `36a7583bc8a539b896d8709daef9bdda28bb58ba`.
Feature branch: `agentic-hub-v4-measurement`.

For project tracking see [Issue #3](https://github.com/Agentic-Trust-Foundation/versel-landing/issues/3).
