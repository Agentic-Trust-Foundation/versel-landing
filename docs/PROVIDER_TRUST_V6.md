# Agentic Hub V6 — Provider Trust & Independent Wallet Boundary

**Stage:** Provider readiness **Preview**, not a production checkout.  
**Date:** 2026-12-10  
**Starting point:** V5 Connected Discovery, pinned commit `b2b6714d0f21fa1f29a06a897ad3752de7bc46c1`.  
**Target project for Preview only:** `prj_LmmisnSxjdE23nn3l3H31BYjR28s` (`agentic-hub-website`).

## Shared-repo governance
Read [SHARED_REPO_LANES.md](SHARED_REPO_LANES.md). There is another landing in the shared repository ecosystem; its verified path/project has not been supplied. Therefore V6 is implemented **only in** `agentic-hub-v6-provider-trust-preview`, never on `main`, the shared archive or another project's Vercel deployment.

## Implemented phase 1 — visible readiness review
- A dedicated Provider Readiness section directly after Connected Discovery.
- Selecting a V5 published-record card sends a **client-side only** event with public record fields to the readiness section.
- The panel displays source kind, provider name, published price if present, observation date, availability and order-eligibility note.
- Provider source links accept HTTPS only; displayed text is set with textContent.
- Five explicit gates: discovery → provider terms/availability → user approval → independent Wallet approval → verified receipt.
- Public snapshots are marked discovery-only; any user-facing order/payment control is **absent**.
- Tabs explain responsibility split between Provider, Trust and Wallet and can be activated by pointer/keyboard.
- Reset/search/mode changes clear the selected Provider to avoid stale readiness information.
- V5 read-only endpoint hardened to **require exact pinned `HUB_SEARCH_ALLOWED_HOST`**, not merely optional allowlist when `HUB_SEARCH_ENDPOINT` is set. Both must be approved and configured server side.

## What was *not* implemented
- No real provider service menu request. For espresso queries the connected offers list was empty and public menu records are discovery-only. Their public item IDs are **not** substitute provider, service or offer IDs.
- No quote signing, order creation, reservation, Wallet intent, owner payment confirmation, funds reservation, settlement or proof generation.
- No reusing MCP connector credentials as serverless HTTP credentials.
- No automatic forwarding of selected providers into an external API.
- No live checkout link.
- No change to separate landing projects or to shared main/archive.

## Safe future V6 integration sequence
1. An actual participating Provider publishes verified `provider_id`, `service_id`, `offer_id` and current service menu revision through an authorized integration.
2. An assistant reads current service menu and quote eligibility using a credentialed, audited server endpoint; never through public browser secrets.
3. User chooses items, quantity and explicit maximum amount. User explicitly requests preparation.
4. Hub prepares an immutable quote with idempotent `request_id`. Preparation alone does **not** move funds.
5. The **independent Agent Wallet** receives the exact signed quote and requests **owner confirmation**. Neither Hub nor frontend can approve, settle or reserve money.
6. Wallet's original intent/payment status is observed. UNKNOWN/timeout requires observation and reconciliation; never retry as a new payment.
7. Only a **signed, verified POSTED purchase proof** after owner settlement may be used for service-order completion.
8. Failed/declined/expired funds flows must follow wallet proof and recovery semantics; a signed no-funds proof must exist before a service order cancellation that requires proof.
9. Signed outcome and receipt are disclosed with full source and exact transaction terms.

## Guardrails & acceptance checks
- [x] V6 runs in its own branch and does not change `main` or archive.
- [x] No production promotion while the second landing's path and desired release process remain unverified.
- [x] Client-side Provider evidence event is public-only and has no financial operations.
- [x] Unknown live availability and order eligibility remain blocked.
- [ ] Preview screenshot/keyboard/mobile QA.
- [ ] Verify API returns 503 in unconfigured state and rejects non-GET.
- [ ] Confirm an authorized end-to-end participating provider before introducing live transaction paths.
- [ ] Review security, privacy, external images licensing and deployment ownership before production.

## Rollback
[V5 frozen source](https://github.com/Agentic-Trust-Foundation/versel-landing/tree/snapshot-agentic-hub-2026-12-10-v5-connected-discovery).