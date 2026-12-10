# Shared repository — landing lane boundaries

Date: 2026-12-10

This repository hosts archived landing variants and active workstreams. It is **shared**. More than one landing is being developed; the newly mentioned second landing has not yet been identified by a verified branch/path/project ID. **Do not assume it is Lumen or the personal-portfolio project.**

## Known and verified scopes

| Scope | Git branch | Vercel project | Allowed use |
| --- | --- | --- | --- |
| Agentic Hub V5 baseline | `snapshot-agentic-hub-2026-12-10-v5-connected-discovery` | `agentic-hub-website` / `prj_LmmisnSxjdE23nn3l3H31BYjR28s` | Frozen rollback |
| Agentic Hub V6 preview | `agentic-hub-v6-provider-trust-preview` | Only `agentic-hub-website`; preview target | Additive, read-only Provider/Trust experience |
| Shared archive | `main` and `archive/` | No automatic production writes | Preservation only; never overwrite |
| Other landing (not verified here) | **Unknown / reserved** | **Unknown / reserved** | Do not modify |

## Hard safeguards
- Do **not** write to `main`, `archive/`, `guildhall-template-redesign/`, `agentic-hub-lumen-concept`, `personal-portfolio`, or any other Vercel project while implementing Agentic Hub V6.
- Build V6 from the exact V5 snapshot SHA `b2b6714d0f21fa1f29a06a897ad3752de7bc46c1`; never merge unrelated branches into the landing implicitly.
- Use only a new, feature-specific GitHub branch; don't force-push or rewrite another branch.
- Every Vercel action must specify the exact project ID and Git ref; use Preview for V6 while the shared repository's second landing identity is unresolved.
- Protect deployed V5 from regression: no Production promotion until the V6 read-only journey and shared-landing boundaries have been reviewed.
- No environment variable or MCP credential reuse across landing sites.
- Service ordering and payments remain disabled in public front-end code. Wallet approval is separate from the Hub.
- Treat shared assets as licensed only after their actual permitted usage is verified.

## Documentation references
- [V5 Connected Discovery baseline](../docs/CONNECTED_V5_GOAL.md)
- [V5 QA](../docs/CONNECTED_V5_QA.md)
- [V6 Provider Trust goal](../docs/PROVIDER_TRUST_V6.md)

## Next lane inventory action
Record the *actual* second landing's verified path, Git ref and Vercel project in this table when available. Do not invent it or infer it from unassociated deployment names.