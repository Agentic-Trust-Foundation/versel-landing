# Vercel Cleanup Checklist — keep V5 as the sole canonical website

**Status: NOT EXECUTED — direct deployment deletion is not available in the connected Vercel action set.**

## Canonical deployment — NEVER DELETE

- Project: `agentic-hub-website`
- Keep deployment: `dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB`
- Original immutable URL: https://agentic-hub-website-p0mmimiw1-ardindokhts-projects.vercel.app/
- Canonical alias now assigned: https://agentic-hub-website.vercel.app/
- Team alias also assigned to the same deployment: https://agentic-hub-website-ardindokhts-projects.vercel.app/
- Source snapshot: [index.html](agentic-hub-website/deployments/dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB/index.html)
- GitHub archive for all deployments remains intact. Do not delete the archive.

## Deletion scope

- **20** other deployments in `agentic-hub-website`.
- **14** deployments in `agentic-hub-lumen-concept`.
- **34** additional deployments total, excluding the canonical V5.
- `agentic-static-assets` is a separate assets-serving project and is explicitly **not included**.
- **Important backup exception:** deployment `dpl_FGi2unWN3w99fnhv1nso5A8hBez5` failed and its original source could not be fully recovered. Only its Vercel metadata was archived. Do not delete it if preserving every byte of unrecovered history is essential.

## Safe manual cleanup in Vercel

1. Confirm the canonical V5 still opens on the immutable URL and `agentic-hub-website.vercel.app`.
2. Open the **agentic-hub-website → Deployments** dashboard, filter by the project, and delete each deployment **except** `dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB`. Each deployment has an ellipsis menu → Delete.
3. For the independent Lumen project, [review project deletion in Vercel](https://vercel.com/d?to=%2Fardindokhts-projects%2Fagentic-hub-lumen-concept%2Fsettings%2Fgeneral%23delete-project&title=Review+in+Vercel); deleting a project may delete its deployments, domains, and settings. The Lumen *source* remains preserved in this GitHub archive.
4. Verify the canonical V5 domain still resolves and the resulting deployment list contains just the V5 deployment for the website project.
5. Check whether any project-level deployment history is retained separately after deletion. If so, remove those deployment records individually.
6. Do not click Delete on `agentic-static-assets`: this is unrelated to the two landing-site deployment tracks and may support other domains.

Vercel reference: https://vercel.com/docs/deployments/managing-deployments

## Exact deletion candidates — agentic-hub-website (not V5)

| Deployment ID | State | Archived source | Original URL |
|---|---|---|---|
| `dpl_8T7h8Cd6MY6D1Hj4FyQsTjojvmrA` | READY | source_saved | [View](https://agentic-hub-website-ix6lvsg0j-ardindokhts-projects.vercel.app) |
| `dpl_DcZxt3i7BkhULmX4G6GtYK2rzmZw` | READY | source_saved | [View](https://agentic-hub-website-g1oxi21x4-ardindokhts-projects.vercel.app) |
| `dpl_8TgUjQnuBCgG6Vdcehc9FDw55QzS` | READY | source_saved | [View](https://agentic-hub-website-d234jlg6n-ardindokhts-projects.vercel.app) |
| `dpl_FbG8cPbNsCWiEL7gz7QhFe6KGTkN` | READY | source_saved | [View](https://agentic-hub-website-8jd030jlk-ardindokhts-projects.vercel.app) |
| `dpl_8xn5omiZaNreMBBmm25i8crEhZTz` | READY | source_saved | [View](https://agentic-hub-website-cc2y7b7hm-ardindokhts-projects.vercel.app) |
| `dpl_EiAcfK2j7YNBFmJZzCWMAazfDEpL` | READY | source_saved | [View](https://agentic-hub-website-flbxp7512-ardindokhts-projects.vercel.app) |
| `dpl_4kyTZWJvfRpqRnSLXgMTFnxbogfD` | READY | source_saved | [View](https://agentic-hub-website-avrt3p9qc-ardindokhts-projects.vercel.app) |
| `dpl_Hq7MNKaGTd3KzreSgY7GfxeN3jRD` | READY | source_saved | [View](https://agentic-hub-website-i2co7uik8-ardindokhts-projects.vercel.app) |
| `dpl_94HGCnNv8WE3E7uWMyZabZZszZZr` | READY | source_saved | [View](https://agentic-hub-website-h1a0rowhy-ardindokhts-projects.vercel.app) |
| `dpl_21rDt2ZaiK3Bk9ckoSQnRZzuR7eR` | READY | source_saved | [View](https://agentic-hub-website-mef4ffjym-ardindokhts-projects.vercel.app) |
| `dpl_AZfJr6aT41Y9AdMTS4oNRxX1JjMx` | ERROR | recovered_from_matching_vercel_file_uid | [View](https://agentic-hub-website-4plgaj2g0-ardindokhts-projects.vercel.app) |
| `dpl_3AxpJgboBeJHQHQzFE4cAcks6jQW` | READY | source_saved | [View](https://agentic-hub-website-1g4p2uezk-ardindokhts-projects.vercel.app) |
| `dpl_8cLx7b6wniNbnKoKaR8LtbbYQGb3` | READY | minimal_or_redirect_source | [View](https://agentic-hub-website-r5thfyh8j-ardindokhts-projects.vercel.app) |
| `dpl_7Mtwg1ubiBEcgh54gKeu4UUS6K7D` | READY | source_saved | [View](https://agentic-hub-website-6261ix9vm-ardindokhts-projects.vercel.app) |
| `dpl_7QMDQjUGSF5Ln3udsJ6RVDCcXtDw` | READY | minimal_or_redirect_source | [View](https://agentic-hub-website-670ykijrr-ardindokhts-projects.vercel.app) |
| `dpl_AcBP4GSeBP8tSaS7JoPJq9faMrgi` | READY | minimal_or_redirect_source | [View](https://agentic-hub-website-aq1ysaeh2-ardindokhts-projects.vercel.app) |
| `dpl_Az9iqycfFAvrJWfjYgKBN13xgviR` | READY | source_saved | [View](https://agentic-hub-website-6fw1binur-ardindokhts-projects.vercel.app) |
| `dpl_44HjV66irimRgkQo8asHkHj411P6` | READY | source_saved | [View](https://agentic-hub-website-at9ugwrjo-ardindokhts-projects.vercel.app) |
| `dpl_5RfmA6925Lso2G9YRwmsdh9aYRCL` | READY | source_saved | [View](https://agentic-hub-website-1w2ikagi3-ardindokhts-projects.vercel.app) |
| `dpl_FGi2unWN3w99fnhv1nso5A8hBez5` | ERROR | metadata_only_source_unavailable | [View](https://agentic-hub-website-8o0fcjw33-ardindokhts-projects.vercel.app) |

## Exact deletion candidates — agentic-hub-lumen-concept

| Deployment ID | State | Archived source | Original URL |
|---|---|---|---|
| `dpl_7QJtMioBdCUurGdiQkoHi5Yz7dyM` | READY | source_saved | [View](https://agentic-hub-lumen-concept-ja7vlbmmb-ardindokhts-projects.vercel.app) |
| `dpl_7kkNySQMzA1GheyDrCnmhtCuJtWo` | READY | source_saved | [View](https://agentic-hub-lumen-concept-gefqne54h-ardindokhts-projects.vercel.app) |
| `dpl_49Gvnn3sjdkyLbWk4yEbtYTZypty` | READY | source_saved | [View](https://agentic-hub-lumen-concept-1djif2dzf-ardindokhts-projects.vercel.app) |
| `dpl_9iaVNc6J311Z8thtceD3qWbTQhF7` | READY | source_saved | [View](https://agentic-hub-lumen-concept-kw87cadwy-ardindokhts-projects.vercel.app) |
| `dpl_4tbygoHtEdEHbS67VNa5MqJWNGNX` | READY | source_saved | [View](https://agentic-hub-lumen-concept-6gl8ebd95-ardindokhts-projects.vercel.app) |
| `dpl_DxZyg4TZy56CcWYx6LgJw98XFWqd` | READY | source_saved | [View](https://agentic-hub-lumen-concept-e0fmkdtoj-ardindokhts-projects.vercel.app) |
| `dpl_Ga4y38QzMQJH7yLmtdVPGNkTE7Ks` | READY | source_saved | [View](https://agentic-hub-lumen-concept-ky1db5iwb-ardindokhts-projects.vercel.app) |
| `dpl_BLBLmT1qJnj1nM9jM2GZrNWrss2W` | READY | source_saved | [View](https://agentic-hub-lumen-concept-16zk4qaki-ardindokhts-projects.vercel.app) |
| `dpl_9XtYvU84NGWPgex6SQTWwL8efA4V` | READY | source_saved | [View](https://agentic-hub-lumen-concept-ddpmedy6v-ardindokhts-projects.vercel.app) |
| `dpl_8KeaxRL5DD1aKXXaiA8rAwwVLXrV` | READY | source_saved | [View](https://agentic-hub-lumen-concept-hq9518cuk-ardindokhts-projects.vercel.app) |
| `dpl_Hm6KtyCgFhYsTfpg5oUQRWYJUmy3` | READY | source_saved | [View](https://agentic-hub-lumen-concept-fndemjocw-ardindokhts-projects.vercel.app) |
| `dpl_CMd57RipJKCxSyDj85MNd8BXnDih` | READY | source_saved | [View](https://agentic-hub-lumen-concept-rhj1jazuf-ardindokhts-projects.vercel.app) |
| `dpl_J3Mp2bK9XgJwSVxmC666QUWHXw3Z` | READY | source_saved | [View](https://agentic-hub-lumen-concept-cpgoudmg2-ardindokhts-projects.vercel.app) |
| `dpl_F2TYPXxtcmfjuTiUxiQc4FDBp8tU` | READY | source_saved | [View](https://agentic-hub-lumen-concept-rfwulpffj-ardindokhts-projects.vercel.app) |

---

**Do not run cleanup from this file automatically.** This is a conservative deletion manifest prepared from the authenticated Vercel inventory and verified GitHub snapshots. All deletion actions still require direct Vercel permissions and explicit execution.
