# GOAL V5 — Connected Discovery (read-only)

**Date:** December 10, 2026  
**Main promise:** No Pain. All Gain.  
**Working branch:** agentic-hub-v5-connected-discovery  
**Protected V4 baseline:** snapshot-agentic-hub-2026-12-10-v4-measurement (commit 590b3af38134194b4fa7c5432a6597504ba3c1a5)

## Outcome
Show the difference between:
1. **Connected published information**, if a separately approved read-only HTTPS Hub endpoint has been configured.
2. **Recorded public menu observations**, retrieved in a read-only Hub connector call and stored as a dated, attributed snapshot.
3. **Clearly fictional UI examples**, available only on explicit request.

The site must never imply that public menu search results can be ordered, paid for, booked or delivered.

## Real data checked for this sprint
Hub `search_offers(query="espresso")` returned:
- **0 items** in `items[]` (no confirmed service offers found for this query).
- **5 items** in `public_menu_matches.items[]`, all **discovery_only=true** and **order_allowed=false**.
- Source records are published merchant menu pages. Some show price in toman and some have no verified price; availability is unknown.
- The snapshot preserves titles, brand/provider, category, source URL, price amount/unit, and last-observed timestamps. It deliberately omits any claim of live ordering.

## Frontend
- New section immediately after GO scenarios, while retaining the existing Hero and architecture.
- User-supplied query and optional area; **no automatic precise location or IP location** is used.
- Button 1: attempt read-only live search through `/api/hub/offers`. Failure explains unavailability and does not silently swap in samples.
- Button 2: open an explicitly labeled, previously observed public-menu snapshot; filters are scoped to this limited snapshot, not global discovery.
- Button 3: open fictional sample provider cards. Not presented as source records.
- Buttons for review display source, observation time, price uncertainty, and explicit non-orderability.
- Approval/Receipt stages shown as **future** and not clickable.
- DOM text is assigned through `textContent`, URLs are HTTPS-only and opened with `rel=noopener noreferrer nofollow`.

## Read-only backend
- `api/hub/offers.js` serves an optional GET endpoint.
- **Disabled by default** without `HUB_SEARCH_ENDPOINT`.
- `HUB_SEARCH_ENDPOINT` must be a reviewed HTTPS Hub HTTP search URL. The MCP connection in ChatGPT is **not** an HTTP API credential for the public website.
- Optionally `HUB_SEARCH_ALLOWED_HOST` must match endpoint hostname; `HUB_SEARCH_READ_TOKEN` is a server-side **read-only** token.
- The route enforces query/location/limit lengths, 6-second timeout, no redirects, no store, validated read-only output fields and no write operations.
- The response parser can normalize `items[]`, `offers[]`, or `public_menu_matches.items[]` after the owner confirms the actual upstream HTTP contract.
- When not configured it returns a 503 unconfigured response; this is expected.

## Constraints
- Never expose Wallet tokens, payment details, user account secrets, provider write credentials or signed proof to the web browser.
- No `prepare_service_order`, Wallet payment, reservation, or completion operations.
- Do not claim real-time availability, current prices, guaranteed delivery, bookability or live provider onboarding.
- Existing V1, V2, V3, V4 snapshot branches remain untouched.

## QA acceptance
- [x] Preview builds and frontend scripts load.
- [x] Public snapshot loads with 5 real attributed records, clearly labeled as historical.
- [x] Search without approved upstream remains unavailable, never falsely live.
- [x] Fictional demo is explicitly identified and shown only on request.
- [x] Source URL opens safely and detail metadata is displayed.
- [ ] Keyboard and mobile usability, reduced-motion and no XSS.
- [x] Project-root API route deployed: GET without upstream returns 503; missing query returns 400; POST returns 405.
- [ ] Verify rights to any borrowed template imagery (separate unresolved V4 item).
- [ ] Only promote after browser QA.

## Next goal
V6 Provider Journey + Trust & Agent Wallet architecture: add real provider service menu review, consent gates, and separate owner-approved financial workflows only after contracted integrations are verified.

## Verified deployment behavior
The initial `src/api/hub/offers.js` path was not exposed as a serverless route (404) because this Vercel project publishes `src/` as static output. Moving the API to **repository-root** `api/hub/offers.js` exposed the route correctly. It is intentionally unconfigured and returns 503 JSON until an approved upstream endpoint is supplied.

