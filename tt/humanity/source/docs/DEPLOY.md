# Release and rollback

## Page map (Squarespace accepts these nested slugs, as it does for `games/typeset`)
| Path | Code block file |
|---|---|
| `/humanity` | `dist/squarespace/hub.html` |
| `/humanity/same-brain` | `same.html`, plus `page-header.html` in that page's header code |
| `/humanity/beat-humanity` | `beat.html` |
| `/humanity/experiments` | `exp.html` |
| `/humanity/experiments/<id>` | `archive/<id>.html`. Until these pages exist, `/humanity/experiments?e=<id>` opens the same question. |

Titles, descriptions and social images for every path are in `dist/squarespace/pages.json`.

## Release order
1. D1: create `tt-humanity`, run each line of `worker/schema.sql`.
2. Worker: upload `dist/worker/api.js` as `tt-humanity`. Bindings: D1 `DB`; secrets `SECRET` (32+ random characters) and `ADMIN_TOKEN` (24+); text `ORIGINS=https://www.taylortailored.co.uk`. Do **not** set `PREVIEW`. Cron `17 3 * * *`.
3. Merge the branch so `https://jrbtayuk.github.io/.github.io/tt/humanity/1/humanity.js` returns 200.
4. Create the four pages, **not linked in navigation**, each with one code block. Set SEO title, description and social image.
5. Check each page, then add the Games hub card.
6. Run the checks in `ADS.md`.

`SECRET` signs sessions and invites. Changing it signs every browser out and breaks open invites.

## Updating
Files are cached for about 10 minutes. For breaking changes copy `tt/humanity/1` to `2`, change `V` in `build.mjs`, rebuild and replace the code blocks. Old pages keep working on `1`.

## Release 2.0 (2 January 2027)
Schema v2 (from `-- v2` in `worker/schema.sql`) went in before the Worker, and the Worker before the front end. Restore point before the change: D1 bookmark `00000012-00000000-00005154-bc46aceaa27c702102e3e4db832de987`. Previous Worker version: `2f66d099`. The v2 tables are additive, so rolling back the Worker or the front end alone is safe.

## Rollback
- **Hide it now:** disable the four pages in Squarespace. Nothing else on the site depends on them.
- **Front end:** `git revert` the merge commit, or put back the previous version folder.
- **API:** Cloudflare > Workers > `tt-humanity` > Deployments > roll back.
- **Data:** D1 > `tt-humanity` > Time Travel restores to an earlier point (check the current retention for your plan). Take an export before any schema change: `npx wrangler d1 export tt-humanity --remote --output backup.sql`.

## Capacity
Each vote writes about 4 rows, each ranked attempt about 5, each finished pair about 8. Check Cloudflare's current free-plan limits for Worker requests and D1 writes before a big push. Totals are counters, so reading a result never scans the votes. If the API is unavailable, practice and pass-and-play still work and the page says so.
