# Agentic Hub — V3 Engagement Implementation & Measurement Plan

**Product promise:** No Pain. All Gain.

**Objective:** Help visitors rapidly understand Agentic Hub and progress to relevant actions, rather than maximizing dwell time alone. This is a front-end explainer, not a live payment or booking service.

## Coverage of the 15 agreed improvements

1. **Clear Hero:** direct promise, three short benefit cues, participant network and guided sample CTA.
2. **Early demo:** five-stage coffee request with fictional options, explicit approval and simulated receipt.
3. **Scroll storytelling:** sticky node graph that follows all five chapters without hiding text.
4. **Scannable text:** question-first headings, short paragraphs and explicit role-specific intros.
5. **Three audiences:** user, provider and developer routes with purpose-built CTAs.
6. **Before/After:** illustrative workflow toggle, explicitly not a measured benchmark.
7. **Ecosystem graph:** role selector with input, coordination role and output.
8. **Progressive disclosure:** quick summary, expandable detail, technical concepts.
9. **Navigation:** reading rail, anchor shortcuts, scroll-progress bar and active section.
10. **Micro-interactions:** tab states, graph highlights, selected options and accessible confirmations.
11. **Everyday uses:** coffee, repair, product comparison and tickets link to relevant examples.
12. **Credibility:** foundation/pilot/roadmap classification; experiment disclosures and reproducible benchmark requirements.
13. **Narrative visuals:** Webflow imagery with lazy-loading, dimensions, alt text and story captions.
14. **Purposeful CTAs:** viewer-specific destinations; no blank signup/contact flow.
15. **Performance & motion:** responsiveness, explicit pause, system reduced-motion support, alt text, progressive interactions and image-loading hints.

## Event contract (not external analytics)

`src/v4-engagement.js` dispatches a client-side `agentichub:engagement` CustomEvent with `detail: {name, properties}`.
Currently, events are **in-memory only**, do not send data to external analytics, and cannot measure real visitor retention until a consent-appropriate measurement adapter is connected. Debug counters are available via `window.agenticHubEngagement.getCounts()`.

Events:
- `read_depth` with `percent` = 25/50/75/100
- `guided_demo_started`
- `sample_option_selected`
- `sample_approved`, `sample_cancelled`
- `guided_demo_completed` with `result`
- `guided_demo_restarted`
- `story_stage_viewed`
- `audience_path_selected`
- `ecosystem_node_selected`
- `before_after_selected`
- `use_case_selected`
- `cta_selected`
- `motion_preference`

Do **not** treat counts from a developer's personal test as real site metrics. Establish analytics with consent, bot filtering and privacy review first.

## Proposed engagement metrics

- **Primary:** 30-second comprehension test ("What does Hub connect and which step requires your approval?"); guided-demo completion rate, audience-path selection rate.
- **Secondary:** content section exposure, relevant CTA activation, manual demo follow-on.
- **Guardrails:** LCP ≤2.5 seconds, INP ≤200 ms and CLS ≤0.1 at p75 in field data (targets, not measured outcomes here); contrast, keyboard focus, touch targets, reduced motion and error-free navigation.
- **Method:** gather minimum two weeks baseline traffic and compare source/device-matched cohorts; A/B-test one material change at a time; don't interpret longer dwell alone as improvement.

## Product claims and limitations

- 90% execution-time, 60% search and 83% resource reductions, if shown, are **early team observations** without published reproducible validation and must remain qualified.
- Provider names, locations, prices, reservations and approvals in demos are **fictional**.
- The demo never performs a real provider request, payment, reservation or Agent Wallet transaction.
- Foundations, pilot paths and roadmap are separate product maturity states.
- External Webflow assets require final licensing/availability, image-content and performance review before publishing broadly.

## QA checklist

- [x] Static HTML tag and duplicate-ID verification.
- [x] JavaScript syntax verification.
- [ ] Visual desktop and mobile QA using browser screenshot.
- [ ] Keyboard and touch: hero links, audience tabs, narrative, 5-stage demo, approval/cancel/reset, ecosystem selections, toggles, CTAs.
- [ ] Validate external asset loads and no broken images.
- [ ] Collect Lighthouse lab report and first-user field data before claiming Core Web Vitals met.
- [ ] Confirm reduced-motion preference and explicit pause on desktop/mobile.

## Safe rollback

V1: `snapshot-agentic-hub-2026-12-10-v1`
V2: `snapshot-agentic-hub-2026-12-10-v2`
V3 (No Pain. All Gain baseline): `snapshot-agentic-hub-2026-12-10-v3-no-pain`.

Current engagement work: `agentic-hub-v3-engagement-15`.
