# Humanity for Taylor Tailored

Hub plus three experiences: Same Brain, Beat Humanity, The Human Experiment. TypeScript, no runtime dependencies, no runtime AI calls.

| Part | Where it runs | Source |
|---|---|---|
| Pages | Squarespace code blocks | `web/src/pages.ts`, built to `dist/squarespace/` |
| JS, CSS, fonts, language packs | GitHub Pages, `tt/humanity/1/` | `web/` |
| API | Cloudflare Worker `tt-humanity` | `worker/index.ts` |
| Data | Cloudflare D1 `tt-humanity` | `worker/schema.sql` |

## Commands
```
npm ci
npm run typecheck
npm test                       # build, scoring rules, API and database
npx playwright install firefox webkit
node tests/e2e.mjs chromium    # also: firefox --quick, webkit --quick
node tests/vitals.mjs          # layout shift, 3 widths
node tests/load.mjs            # local staging only
node tests/live-shell.mjs      # real embed inside the live page shell, ads and analytics blocked
node tests/server.mjs 8787     # local site at http://127.0.0.1:8787/humanity
```
`HM_API=https://… npm run build` points the embeds at a different API.

## Docs
`docs/DEPLOY.md` (release, rollback, backup), `docs/CONTENT.md` (schedule, prompts, languages), `docs/DATA.md` (privacy, retention, analytics), `docs/ADS.md` (Journey set-up and verification matrix).
