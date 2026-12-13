# Agentic Systems Visual

Production source snapshot, version 0.18.7, recovered from Vercel deployment `dpl_G17qXqyY3D5aAYVmKp1i4FZcFHSh` (2026-12-13 UTC).

- Production project: `agentic-systems-visual`.
- Deployment: https://agentic-systems-visual.vercel.app/
- Custom domain: https://systems.agentichub.ir/ (Vercel alias is assigned; previous independent DNS checks did not confirm delivery of current assets).
- 69 original source files, 466199 bytes, verified by the original Vercel SHA-1 for each file and Git blob SHA.
- Preserves both languages, themes, React Flow sections, logo assets, contact/footer refinements, sidebar cleanup and AgentMail server-side contact API.

## Build and deployment

Use this directory as the project root. On a clean checkout, run `npm install` and `npm run build`. The original build scripts apply the preserved patches to the base files and run browser/API checks. They modify source files during build; use a clean checkout for each build. Do not run these patch scripts twice over already-patched files. Some Vite build plugins depend on external assets, and exact future rebuild availability has not been independently guaranteed.

For production, configure `AGENTMAIL_API_KEY` as a sensitive environment variable in Vercel. The existing inbox is `info@agentichub.ir`. Never commit an API key, production environment files, or customer messages. Email messages remain in AgentMail; they are not part of this source backup. The contact endpoint is `api/contact.js`. The browser never receives the key.

The original package versions, test dependencies and configuration are preserved as deployed; this is a source snapshot, not a dependency-upgrade or security-audit release.

The site and its historical archive are independent; do not overwrite older archived versions.
