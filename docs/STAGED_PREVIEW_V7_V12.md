# Agentic Hub — V7–V12 staged Preview (2026-12-10)

## Deployment boundary
- Site: Agentic Hub only, Vercel project `prj_LmmisnSxjdE23nn3l3H31BYjR28s`.
- Branch: `agentic-hub-v7-v12-staged-preview`, forked from approved V6 preview.
- Existing production remains V5 until explicitly reviewed and authorized.
- **Shared repository warning:** another landing is being built. Do not edit `main`, `archive/`, other Git branches or any other Vercel project. Its exact path and project ID have not been independently confirmed.
- The V6 baseline and V5 snapshot remain available for rollback.

## Included features
**V7:** read-only search adapter enforces safe HTTPS host, length caps, JSON and response-size checks, provenance, item-level observation timestamps, unknown availability and partial-result disclosures. A success with published records does not mean they are orderable.

**V8:** read-only provider menu route with explicit provider/service ID validation, allowlisted host, opt-in upstream approval, catalog revision and no order actions. Its UI is enabled only for actual published offers with provider IDs; public menu snapshots and fictional records do not qualify.

**V9:** machine-readable `src/agent-capabilities.json` descriptor of HTTP GET interface and rules. **This is not a deployed MCP server or A2A service.**

**V10:** standalone browser simulation in the landing. The mock Wallet approval requires explicit synthetic owner confirmation, enforces an illustrative IRR cap, reconciles the SAME fixed mock intent and labels every quote and receipt fake. No order, Wallet or payment APIs are called.

**V11:** automated synthetic tests and browser QA of V7/V8 API response boundaries, V10 transitions, desktop/mobile interactions and no surprise payments. Must retest after each deployment.

**V12:** `GET /api/hub/workflow-readiness` advertises an always-blocked report. The CLI `scripts/v12-release-gate.mjs` validates evidence structure and fails closed if any of 11 conditions lack valid evidence. It does NOT approve or deploy Production.

## External blockers — not done
- [ ] Exact Git/Vercel identity of the second landing verified and release ownership defined.
- [ ] Approved Hub HTTPS read-only endpoint and scoped server-side token, actual live discovery contract and freshness verified.
- [ ] Real eligible provider/service catalog with consented IDs, current terms and inventory.
- [ ] Real Agent interoperability security testing.
- [ ] Separate owner-confirmed Agent Wallet integration, exact signed quote, policy and payment-proof validation.
- [ ] End-to-end test in a real authorized provider/Wallet staging environment; negative security testing.
- [ ] Legal/privacy and inherited visual asset rights review.
- [ ] Actual field Core Web Vitals with sufficient traffic.
- [ ] Exact release commit, project/branch and independent security/owner authorization.

## Expected failures are features, not bugs
- `GET /api/hub/offers?query=espresso` → `503 unconfigured` while Hub HTTP upstream is absent.
- `GET /api/hub/provider-menu?provider_id=a&service_id=b` → `503 unconfigured` without approved provider menu upstream.
- `POST` to either API → `405`.
- `GET /api/hub/workflow-readiness` → `200` with `ready:false`, `passed:0`, `total:11`.
- Running the V12 CLI with `docs/V12_ATTESTATIONS_TEMPLATE.json` returns exit code 2.

## Smoke commands
```bash
node --test tests/v10-wallet-safety.test.mjs
node scripts/v12-release-gate.mjs docs/V12_ATTESTATIONS_TEMPLATE.json
```
The second command is expected to **fail closed**. No real payment credentials belong in the repository or public web page.

## Other landing protection
Release only the `agentic-hub-website` Preview deployment. Do not merge this branch into `main` or change the project's production aliases until an explicit reviewed Production Release decision is made.
