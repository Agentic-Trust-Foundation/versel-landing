# Agentic Hub × Guildhall — implementation map

**Status: implementation committed and deployed to Vercel Preview. Static source and HTTP checks passed. Authenticated visual/interaction QA remains pending; Production has not been promoted.**

## Sources of truth

### Design source
- Cloned Guildhall Showcase Webflow project: [Hossein's Marvelous Site](https://hosseins-marvelous-site-27840e.design.webflow.com/)
- Webflow site: `6b18e82ec803ec9a0e582149`
- Home page: `6b18e830c803ec9a0e5821a0`
- Designer inspection confirmed Home page in Design mode.
- Configured breakpoints: Desktop (base), Tablet (max 991px), Mobile L (max 767px), Mobile (max 479px).
- Core Webflow font faces: Switzer 300/500, Geist 400/500, Geist Mono 500, IBM Plex Mono 400.
- Design tokens: background `#110f0d`, ink `#0c0a09`, line `#292524`, strong line `#44403c`, text `#fafaf9`, muted `#a6a09b`, surface `#1c1917`, amber `#f5b544`.
- Exact published Guildhall CSS is retained unchanged at `site/css/guildhall.css` (85,236 bytes).
- Webflow native IX3 interaction list for Home: 0. The published page uses page-level GSAP 3.12.5 + ScrollTrigger custom code; that original motion source and loader are reused and adapted.
- Page-level freeform code was read directly from the Webflow page.

### Product/content source
- Canonical Agentic Hub V5 deployment: `dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB`
- Exact archived HTML: `archive/agentic-hub-website/deployments/dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB/index.html`
- Source SHA: `97b59c660f54919e00c238b4879796831bfd4a14`
- Exactly 12 product sections in the canonical page.
- Original V5 network SVG is the only Agentic Hub illustration reused in the new site.

## Section-by-section mapping

| Agentic Hub section | Guildhall layout/component | Retained V5 material and behavior |
|---|---|---|
| Hero / `#top` | `hero_section`, `section_frame`, `section_content`, `hero_copy`, `hero_visual` | Original brand, headline, lead, CTAs, metadata and network SVG. |
| Protocol / `#protocol` | `works_section`, `works_frame`, `works_content`, `works_label`, `platform_item` | Protocol introduction, open-layer kicker, explanation and four protocol stages. No Guildhall customer logos are used. |
| Why / `#why` | `section_head`, `run_steps`, `run_step` | Fragmented discovery, connective layer and coordinated-action cards. |
| Efficiency / `#efficiency` | `label_frame`, `num_head`, `num_stats`, `num_stat`, `review_cell` | 90% execution-time reduction, 60% fewer searches, ~83% combined cost/token reduction, baseline bars, caveat and both café journey paths. |
| Ecosystem / `#ecosystem` | `connect_section`, `section_content`, `connect_cell`, `connect_visual` | Original ecosystem copy and People / AI Assistants / Hub / Businesses & Providers / Platforms & Agents diagram. |
| Benefits / `#benefits` | `run_steps`, `run_step` | All nine original advantages. |
| Use Cases / `#usecases` | `run_steps`, `run_step` | All twelve original domains, labels, icons and descriptions. |
| How it works / `#how` | `run_section`, `run_stage-holder`, `run_stage`, `run_steps` | All six original stages; visual uses the original V5 network SVG, not Guildhall's fictional agent diagram. |
| Capabilities / `#capabilities` | `connect_section`, `connect_cell`, `connect_visual`, `trace_frame`, `trace_step`, `chip_list` | All 19 entries, Foundation/Pilot/Future status, search and all four filters. |
| Explorer / `#explorer` | `world_cell`, `world_stage`, `world_frame`, `chat_frame`, `chat_message` | All five original sample scenarios, chat responses, scenario switching and disclaimer. No fictional Guildhall agent personas are displayed. |
| Trust / `#trust` | `connect_cell`, `step_visual`, `controls_panel`, `controls_row` | Four original trust principles, icons, descriptions and implementation caveat. |
| Roadmap / `#roadmap` | `review_cell`, `trace_frame`, `trace_step` | All eight original roadmap stages, labels and descriptions. |
| Closing / `#connect` | `closing_copy`, `closing_stage` | Original closing headline, description, CTA and V5 SVG. |
| Footer | Guildhall `section_frame`, `section_content-stack`, `footer_top`, `footer_bottom` | Original Agentic Hub brand, footer description and copyright. |

## Guildhall-only sections intentionally not copied

- Pricing plans: no Agentic Hub pricing source exists.
- Theme/world selector: not a V5 product feature. Only V5's light/dark toggle remains.
- Customer/logo strip: no customer or partner proof source exists.
- Guildhall's fictional agent characters, personas and product claims are excluded.

## Theme and interaction preservation

- Guildhall dark is the default.
- V5's `#theme` control still toggles the original `body.light` state.
- The original V5 light palette (`#f3f2ee`, `#fff`, `#e8e8e2`, `#687477`, `#5d777b`, etc.) is mapped onto Guildhall token names; Guildhall typography and component geometry remain the design system.
- V5 capability filters/search and all five Explorer samples remain interactive in the shipped JavaScript.
- The original Guildhall GSAP/ScrollTrigger loader, section reveals, nav animation, button feedback and section motion are reused; the loader's fictional theme carousel and product copy are replaced with Agentic Hub's existing brand and footer tagline.
- Reduced-motion preference is respected by the original template runtime and the Agentic Hub reveal layer.

## Content-preservation check

A normalized text-token comparison against the canonical V5 HTML passed for all 12 section IDs. The 12 section bodies retain the original V5 wording and order; only wrappers, classes and presentation structure change.

## Change control

- No changes to the immutable V5 deployment.
- No changes to the Webflow clone.
- All implementation files live in `guildhall-template-redesign/site/`.
- Latest Preview: open the newest deployment for branch `guildhall-template-redesign` in the [Vercel project dashboard](https://vercel.com/ardindokhts-projects/agentic-hub-website).
- The original V5 deployment remains READY, and the existing V5 project URLs still return the V5 page.
- Production promotion and alias changes have not been performed.
