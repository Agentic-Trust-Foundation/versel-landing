# Strict template redesign — source inspection and section mapping

**Status: Phase 1 substantially inspected; Phase 2 mapping drafted; implementation blocked pending live Designer breakpoint/interaction validation.**

## Source of truth

### Design source (exclusive)
- Cloned Webflow site: [Hossein's Marvelous Site](https://hosseins-marvelous-site-27840e.design.webflow.com/)
- Webflow site ID: `6b18e82ec803ec9a0e582149`
- Home page ID: `6b18e830c803ec9a0e5821a0`
- Only one page was returned by Webflow Pages API: Home, published path `/`.
- This is the cloned Guildhall Showcase source. Its Webflow project is inspected read-only; do not edit the template source during implementation.

### Product/content source (exclusive)
- Canonical Agentic Hub V5: [Vercel V5 deployment](https://agentic-hub-website-p0mmimiw1-ardindokhts-projects.vercel.app/)
- Immutable deployment: `dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB`
- Archived exact HTML: [V5 source snapshot](https://github.com/Agentic-Trust-Foundation/versel-landing/blob/main/archive/agentic-hub-website/deployments/dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB/index.html)
- GitHub source SHA: `97b59c660f54919e00c238b4879796831bfd4a14`
- One-page source with 12 sections and a single inline JavaScript block. V5 must remain unchanged.

## Phase 1 — What was actually inspected

### Guildhall Webflow clone
- One page: Home.
- Webflow element tree: 4,150 nodes.
- 20 section-level regions in page order: hero, works/platform strip, run workflow, seven numbered label dividers and related connect sections, step-in controls, review, themes, numbers, pricing, FAQ, closing.
- 241 Webflow styles/classes. All retrieved style records are site-local (`isFromLibrary: false`); no component definitions were returned.
- 1 variable collection (Base collection) with 20 tokens.
- 31 assets (WebP, SVG, WOFF2); 6 custom font faces.
- Page-level Webflow IX3 interaction query returned 0 interactions.
- Site freeform head/footer code returned empty strings. Site custom-code block lookup returned 404; this does not prove there is no code in every publish/build context.
- Designer breakpoint query could not run because the Webflow Designer MCP bridge was not active. The style API did return main and small overrides for many styles, but exact breakpoint inventory and interactive visual preview remain unverified.

### Guildhall design tokens read from Webflow Variables
| Token | Value |
|---|---|
| Background | `#110f0d` |
| Ink | `#0c0a09` |
| Line | `#292524` |
| Strong line | `#44403c` |
| Dots | `#2e2a27` |
| Text | `#fafaf9` |
| Text soft | `#d6d3d1` |
| Text muted | `#a6a09b` |
| Text dim | `#79716b` |
| Surface | `#1c1917` |
| Button light | `#f5f5f4` |
| Active chip | `#e7e5e4` |
| Accent amber | `#f5b544` |
| Overlay | `rgba(12,10,9,0.8)` |
| Display font | Switzer |
| Body font | Geist |
| Mono font | Geist Mono |
| Secondary mono | IBM Plex Mono |

### Selected exact layout values from Guildhall styles
- Body base font-size: `0.8333333333333334vw`; small override: `4vw`.
- Nav height: `4.25em`; desktop horizontal padding `4.75em`; small horizontal padding `1em`.
- Main content width: `64em`; small breakpoint changes to auto width and column flow.
- Section outer horizontal padding: `2em` desktop; `1em` small.
- Section frame uses 1px solid token line borders (top border often 0).
- Section heading: `2.125em`, line-height `1.1765`, weight 300, letter spacing `-.02em`, Switzer; small `1.875em` and normal whitespace.
- Body lead: Geist, 1em / 1.5; hero lead: Geist, 1.0625em / 1.5294.
- Button: 0.875em, weight 500, radius `.5714em`, light button surface.
- Main visual panel: `31.875em × 27.5em`; hero visual: `31.875em × 31.25em`.
- Pricing cards are vertically separated by dotted-line backgrounds and become horizontal dividers on small screens.

## Phase 2 — Section mapping (no content removal or invention)

The final implementation retains all 12 Agentic Hub V5 sections and all original copy/data/controls. Guildhall's visual primitives are reused where they are a true layout match. Guildhall-only pricing/themes/logos are not populated with invented Agentic Hub content.

| # | Agentic Hub V5 section | Existing content/functionality to retain | Closest Guildhall layout | Adaptation / asset rule |
|---:|---|---|---|---|
| 1 | Hero / `#top` | Brand, hero headline, intro, primary/secondary CTA, existing decorative hub/line SVG | `hero_section` / `hero_visual` / `hero_content` | Reuse Guildhall split hero, grid frame, typography and button; keep V5 wording and existing SVG. |
| 2 | Protocol / `#protocol` | Explanation of fragmentation and shared discovery layer | `works_section` / compact intro layout | Use the Guildhall narrow bordered content column; retain full protocol explanation. |
| 3 | Why / `#why` | Fragmented discovery → connective layer → coordinated action | `connect_section` | Use Guildhall's left-copy/right-visual split and numbered/label framing; preserve all three stages and copy. |
| 4 | Efficiency / `#efficiency` | 90% execution-time reduction, 60% fewer searches, ~83% lower combined cost+tokens; baseline comparison; café/espresso flow | `run_section` plus `numbers` layout primitives | Use Guildhall's run/timeline and metric presentation. Preserve the baseline direction, qualifiers and exact values; do not imply guaranteed results. |
| 5 | Ecosystem / `#ecosystem` | Shared layer between intent and services; ecosystem role | `connect_section` | Use Guildhall's bordered split panel and diagram area; retain source text and existing SVG/diagram. |
| 6 | Benefits / `#benefits` | Nine existing practical advantages | `desks` / repeated card or grid primitives | Map each existing benefit into the closest existing Guildhall repeated item/card layout; do not drop any of the nine. |
| 7 | Use Cases / `#usecases` | Existing everyday use cases and categories | `world` / character-world presentation | Use Guildhall's visual panel + item/character rhythm; preserve exact V5 scenario names, descriptions and categories. |
| 8 | How it works / `#how` | Six existing stages: Express intent; Interpret & structure; Discover participants; Compare & coordinate; Approve & act; Track & learn | `run_section` / workflow timeline | Adapt Guildhall's workflow timeline to six steps; preserve every stage and its original description. |
| 9 | Capabilities / `#capabilities` | Capability catalogue with Foundation/Pilot/Future status, search and status filters | `desks` / list-and-detail layout | Reuse Guildhall's job-desk/list UI patterns; preserve all 19 capability entries, search, filters and maturity labels. |
| 10 | Explorer / `#explorer` | Existing sample conversation explorer and scenario switching | `world` / character conversation panel | Reuse Guildhall's character/conversation presentation; retain all five original sample scenarios and the existing interaction logic. |
| 11 | Trust / `#trust` | Human authority, explicit approval, visible context and control principles | `step-in` + `review` | Use Guildhall's pause/reassign/review controls layout; preserve V5's authority and approval language, not Guildhall's product actions. |
| 12 | Roadmap / `#roadmap` + Connect / `#connect` | Roadmap stages and existing contact/closing CTA | `review` / `closing` | Map roadmap as a sequence/timeline and closing CTA as Guildhall closing panel. Retain all roadmap stages and existing contact links. |

### Template sections with no Agentic Hub equivalent
- Guildhall's Pricing plans: V5 has no Agentic Hub pricing plan section. Do not copy Guildhall's Starter/Team/Enterprise prices or claims.
- Guildhall's theme/world selector: V5 has no theme-switcher feature. Do not add a Guildhall theme selector to Agentic Hub.
- Guildhall's customer/platform logo strip: V5 has no corresponding customer-logo proof section. Do not reuse Guildhall's logos as Agentic Hub customers or integrations.
- Any Guildhall-specific product claim, feature, pricing, quote, agent character, demo state or customer logo must not be presented as an Agentic Hub capability.

## V5 content and functionality inventory
- Exactly 12 sections listed above, one Home route (`/`).
- Existing navigation anchors: `#protocol`, `#efficiency`, `#ecosystem`, `#capabilities`, `#usecases`, `#roadmap`, `#connect`; all links must remain functional after mapping.
- Existing interactions in V5 source: theme toggle; responsive nav toggle; capability status filters (All/Foundation/Pilot/Future); capability text search; five scenario chips that populate the conversation explorer; mobile nav close on link selection.
- Existing inline visuals: one SVG and CSS-generated decorative graphics. V5 source has no `<img>` elements; do not replace its inline SVG or CSS visuals with generated/stock images.
- V5's exact single inline JS block must be preserved functionally; do not replace product logic with static mockups.

## Deviations / unresolved validation gates
1. The Webflow clone is a single Home page. No additional template pages were returned by the Pages API.
2. Native IX3 list query returned zero records. The actual published page's runtime behavior still needs browser/Designer preview verification before implementation can claim full animation parity.
3. Designer bridge was not active when breakpoints and live element snapshots were requested. Exact breakpoint inventory, responsive screenshots and hover/scroll animation visual states remain unverified.
4. Webflow custom code block read returned a 404 for the site-level script block; site freeform head/footer reads were empty. Registered/applied script lists still require a successful read.
5. The 20 Webflow section-level regions include label-divider sub-sections. They are not 20 independent product-content sections. The mapping retains the 12 V5 sections and uses Guildhall's actual visual layout patterns.

## Change-control
- V5 remains the immutable content source and must not be overwritten.
- The cloned Guildhall site is the design source and must remain unmodified.
- Implementation belongs in a separate project/deployment and a new archive snapshot.
- No Agentic Hub copy, section, CTA, feature, image, price, statistic or route may be invented.
- Do not implement until the Webflow Designer is active and the remaining responsive/runtime inspection gates are resolved.
