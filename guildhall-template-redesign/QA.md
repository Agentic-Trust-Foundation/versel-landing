# QA — Agentic Hub Guildhall redesign

## Automated source checks
- Canonical V5 source SHA verified.
- Guildhall published CSS reused byte-for-byte.
- Original Guildhall page-level GSAP/ScrollTrigger source and loader adapted from the cloned Webflow Home page.
- All 12 original V5 section IDs retained.
- Source text/content parity checked section-by-section; only semantic wrappers and visual classes are changed. Number values, step separators, capability statuses, Explorer labels and trust caveat order are retained.
- 3 problem cards, 9 benefits, 12 use cases, 6 workflow steps, 19 capabilities, 5 Explorer scenarios, 4 trust principles, 8 roadmap steps, 3 metrics and 2 comparison paths are present.
- Capability search and all four filters remain functional.
- V5 theme toggle remains; dark Guildhall is default and V5 light palette is mapped onto Guildhall tokens.
- Original V5 network SVG is the only Agentic Hub visual asset.
- No Guildhall-only pricing, customer logos, fake agents, testimonials or product claims are used.
- V5 deployment and Webflow clone are unchanged.

## Runtime validation
- Pending deployment of this pass.
- Pending authenticated browser test of desktop/mobile rendering, light/dark toggle, capability search/filters, Explorer switching, navigation, loader and scroll animations.
- Production promotion remains blocked until visual and functional checks pass.
