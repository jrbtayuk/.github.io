# Data, retention and measurement

## What is stored
| Where | What | Kept |
|---|---|---|
| Browser (`hm:` keys) | Random session code, language, streak, personal bests, unfinished round | Until cleared |
| Server | Votes against a keyed hash of the session code; optional country | 400 days, totals kept |
| Server | Ranked attempts (score, input type) | 30 days, totals kept |
| Server | Friend matches and picks | Unfinished: 1 day after the 7-day expiry. Finished: 30 days after it |
| Server | Rate-limit counter on an IP hash whose key changes daily | 1 hour, cleared nightly |

No names, emails, raw IPs, fingerprints or precise location. "Delete my Humanity data" on every page removes a player's rows; anonymous totals stay. Sessions use a bearer header, not a cookie, because the API is on another domain and Safari blocks cross-site cookies.

**For your review, suggested privacy-policy text:** "Our Humanity games store a random code in your browser and keep your votes, scores and friend matches against it so that you can see results. We don't ask for your name or email. You can add a country if you wish. You can delete this data from any Humanity page."

## Invites
The token sits after `#`, so browsers never send it to a server. It is removed from the address bar before other scripts load where possible, works for one person, and lasts seven days. Picks are never sent to either player until both are locked.

## Analytics
Events go through the site's existing `gtag`, so its consent setting applies. No second page view is sent. `page_location` is always the clean path.

| Event | When | Parameters |
|---|---|---|
| `hm_view` | Page ready | `hm_experience`, `hm_lang` (on every event) |
| `hm_card_select` | Hub card or test chosen | `hm_to` / `hm_test` |
| `hm_start`, `hm_round_complete`, `hm_abandon` | Play | `hm_mode`, `hm_round`, `hm_test`, `hm_ranked`, `hm_reason` |
| `hm_invite_created`, `hm_invite_joined`, `hm_pair_complete` | Same Brain | `hm_rounds`, `hm_mode` |
| `hm_valid_submission`, `hm_duplicate_vote`, `hm_finish`, `hm_practice_finish` | Saved results | `hm_item`, `hm_test` |
| `hm_reveal` | Result shown | `hm_score_band` (tens only), `hm_item` |
| `hm_share_intent`, `hm_copy_confirmed` | Sharing; copy fires only after the clipboard accepts | `hm_method`, `hm_kind` |
| `hm_replay`, `hm_next_experience`, `hm_return`, `hm_error` | Retention and faults | `hm_to`, `hm_streak`, `hm_code` |

Never sent: picks, answers, tokens, match ids, private URLs.

| Metric | Numerator / denominator |
|---|---|
| Starts per landing | users with `hm_start` / users with `hm_view`, by page |
| Completions per start | `hm_pair_complete` or `hm_valid_submission` / `hm_start` |
| Joins per invitation | server `invite_joined` / `invite_created` (not share taps) |
| New players per player | `invite_joined` / sessions with a finished match |
| Next-day and 7-day return | GA4 cohort on `hm_start` |
| Revenue | Journey dashboard by URL, against GA4 sessions on the same path |
GA4 counts only people who accepted analytics. The server counts everyone.

## Score challenge links (2 January 2027)
Sharing a Beat Humanity score adds `?beat=<score>` to the link. It holds only the number the player chose to share. It is checked against the test's range and ignored if invalid. "Done today" and the score bands are kept in the browser; the bands are fixed in `web/src/beat.ts` and describe a score, not a person.

## Added in 2.0
| Table | Holds | Kept |
|---|---|---|
| `groups` | Private group or league: random id, hashed invite, rounds, host's random session, closed/revealed flags | 7 days (group) or 12 weeks (league), then purged 30 days later |
| `members` | Random session, an animal name from a fixed list, sealed picks | With the group. Leaving deletes the row |
| `week` | Mystery-test points per random session per week | 90 days |
| `country` | Monthly score totals by opt-in country, test and control. No session, so a count can't be traced back | Kept as totals |

Picks are never returned to anyone, host included, until the host reveals, which needs three finished players. Invites are stored as hashes and are only ever sent back to the host. Countries appear only when two or more have 100 results for that test and control in the month. "Delete my Humanity data" removes groups you host, your seats in others, and weekly points.

Personal history, badges and bests live in the browser only (`hm:bh:log`, `hm:badges`, `hm:bh:pb:*`).
