# Editing content

**Schedule:** `EXPERIMENTS` in `shared/content.ts`. Order is the schedule, one a day from `START_DAY` (UTC), then it loops. Anyone who voted the first time sees the results on the repeat.

| Job | How |
|---|---|
| Preview | `node tests/server.mjs`, open `/humanity/experiments?e=<id>` (future items stay locked; use `tests/e2e.mjs` "every question type" to render all 30) |
| Add | Append an entry with a new id and add its text under `exp` in `en.json`, `es.json`, `pt-BR.json`. Tests fail if anything is missing. |
| Correct wording | Edit the text only. Votes are unaffected. |
| Change options or geometry | Never in place. Retire the old id and add a new one, so old results keep their meaning. |
| Retire | Set `status` to `'retired'`. It leaves the schedule and archive and stops accepting votes. |
| Reorder | Only items whose date hasn't come yet. |

Scenes follow the same rule: geometry is fixed once published. New matches pick up a new scene id.

**Stats:** `curl -H "Authorization: Bearer $ADMIN_TOKEN" https://<api>/v1/admin/stats` gives 30 days of votes, ranked attempts, invites created, invites joined and pairs finished, plus the schedule.

## Languages
| Status | Languages |
|---|---|
| In the menu, all strings present, machine-written, **not reviewed by a native speaker** | Spanish, Brazilian Portuguese |
| Prepared, off the menu, 82 key strings only, unreviewed. Open with `?lang=` | Hindi, Indonesian, French, German, Arabic (right to left), Japanese, Turkish |

Untranslated text falls back to English. To launch one: finish its JSON, have it reviewed, move it from `PREPARED` to `LAUNCH` in `web/src/core.ts`, and add it to the full-coverage test. The long editorial under each game is English only.
