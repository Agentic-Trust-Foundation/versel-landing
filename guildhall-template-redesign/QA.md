# QA — Agentic Hub Guildhall redesign

## Source and implementation checks
- Canonical V5 source SHA verified: `97b59c660f54919e00c238b4879796831bfd4a14`.
- Guildhall published CSS reused byte-for-byte (85,236 bytes).
- Original Guildhall page-level GSAP/ScrollTrigger source and loader adapted from the cloned Webflow Home page.
- All 12 original V5 section IDs retained.
- Normalized text-token comparison passed for all 12 section bodies.
- Original V5 counts retained: 3 problem cards, 9 benefits, 12 use cases, 6 workflow steps, 19 capabilities, 5 Explorer scenarios, 4 trust principles, 8 roadmap stages, 3 metrics and 2 comparison paths.
- Capability search and all four filters are present.
- V5 light/dark toggle remains; dark Guildhall is default and V5's light palette is mapped onto Guildhall tokens.
- Original V5 network SVG is the only Agentic Hub illustration.
- Guildhall-only pricing, customer logos, fictional agent personas, testimonials and product claims are excluded.
- Original V5 deployment and Webflow clone are unchanged.

## Vercel Preview
- A final preview deployment was submitted after the last hero-asset cleanup. Open the Vercel project and select the newest Preview for branch `guildhall-template-redesign`.
- The immediately preceding preview was `READY`; its 7/7 files returned HTTP 200. The final cleanup changes only remove duplicate, non-source hero captions and their unused CSS. HTML, Guildhall CSS, adaptation CSS, product JS, Guildhall motion JS, Agentic Hub reveal JS and V5 SVG.
- Static response checks passed: 12 sections, all section IDs, exact normalized text parity across all 12 V5 sections, 19 capability rows, five Explorer buttons, dark default, theme toggle, filters, original loader and original motion source.
- Product JS, adapted Guildhall motion JS and reveal JS pass JavaScript syntax checks.
- All internal navigation anchors resolve to an existing section or the top anchor.
- Responsive rules for 991px, 767px and 479px are present in the adaptation layer; the original Guildhall CSS is retained unchanged.
- Product interaction logic was exercised with a DOM mock: theme toggle changed `body.light`; Foundation/Pilot/Future filters and search changed capability visibility; Product comparison switched the Explorer chat. This is a logic-level test, not a real browser click-through.

## Original V5 / Production protection
- The original V5 deployment remains `READY`.
- The V5 preview URL and both project domain URLs still return the original V5 page (12 sections and original metric content); no Guildhall loader is present there.
- No production promotion or alias change was performed.

## Remaining validation
- Automated browser screenshot and click-through testing is not complete. The Preview URL is behind Vercel SSO, and the unauthenticated browser test was redirected to Vercel's login screen.
- Please open the Preview while signed into Vercel to confirm visual rendering at desktop and mobile widths, theme toggle, search/filters, Explorer switching, mobile navigation, loader and scroll animations.
- Production promotion remains blocked until that authenticated visual/interaction check is complete.
