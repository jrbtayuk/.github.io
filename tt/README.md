# Taylor Tailored site code (moved out of Squarespace)

Since 18 Dec 2026 the two big Squarespace footer code blocks only load these files.
Edit the files here, then bump the version folder and update the two `<link>`/`<script>` tags
in the Squarespace footer code blocks (cached copies otherwise linger for up to 10 minutes).

- `2026-12-18a/search.css`, `search.js`: TT Search 2026.12 (footer code block 1)
- `2026-12-18a/footer.css`, `footer.js`: TT SHARED through TT FOR YOU (footer code block 2)
- `2026-12-18a/footinj-a.*`, `footinj-b.*`: sitewide Footer code injection, before and after the Skimlinks tag

Each original inline script is wrapped in try/catch, in its original order, with its
original `<!-- marker -->` as a comment. Originals are backed up in the project's
site-audit/2026-12-18/backups folder.

## Change notes
- 18 Dec 2026: footer.js in 2026-12-18a edited in place (no version bump, because the version tag sits in the Fluid footer code block, which needs the page editor). The section feed (Feed in footer.js) no longer auto-appends a batch while the end of the feed is on screen; it holds the batch until "Show more stories" is tapped. Fixes the large layout shift on /history and other section pages. Files are cached for up to 10 minutes.
- 18 Dec 2026: For You (TT_FY mount) now starts building 2000px before it scrolls into view (was 600px), so it no longer pushes the footer down at the end of articles.
- 18 Dec 2026: footinj-a.js article rail: late-loading 'More on…' modules are now appended at the end of the rail instead of above the existing list, so they no longer push it down.
- 19 Dec 2026: footinj-b.js in 2026-12-18a edited in place (TT GP ACCESS 6, `place()`). Every article tagged `health` (`article.tag-health`), in any section, now gets one link to /gp-notes: the existing "Prepare your questions with My GP notes" link where the article has a questions-to-ask section, otherwise "Got a GP appointment coming up? Prepare with My GP notes, free" at the end of the article text (before its Sources or Next Reads heading when it has one). Articles without the tag behave as before. Part of the Taylor Tailored Health work (owner decision D6); tracked in that project's TRACKER.md.
- 31 Dec 2026 (pending merge): footinj-b.js TT GA4 CONSENT BRIDGE no longer sends a manual `page_view` when a consent-denied `page_view` was already sent on the page. GA4 reprocesses denied hits once consent is granted on the same page, so the manual event counted the page twice (views per user 2.3 and bounce 3-6% on articles published after 10 Dec, against 1.4 and 40-55% before). The manual event is kept only when no `page_view` request of any kind is seen after 3 seconds. Expect reported pageviews in GA4 and Journey to fall by roughly a third and page RPM to rise; revenue is unaffected. Rollback: `git revert` this commit.
- 31 Dec 2026: footer.js desktop rail (`place()`, marker TT RAIL 300). The rail is now 300px wide or hidden; it used to appear at any width from 220px, and Journey's 300px sidebar ad was clipped on screens under about 1420px. Screens with room keep the 40px gap; 1366px laptops get the rail with a gap of 20px or more; narrower screens (1280px class) show no rail and no sidebar ad. Tested in house-ads mode at 1280, 1351, 1440 and 1920px. Rollback: `git revert` this commit.
- 31 Dec 2026: footinj-b.js + footinj-b.css, marker TT CONSENT BANNER LIFT. The Squarespace cookie banner (raised above the adhesion ad on 10 Dec) covered Journey's bottom adhesion ad until the visitor chose: all 50px of it on phones, 67 of 90px on desktop. The banner now sits directly on top of the adhesion ad (`--tt-adh-h`). Tested in house-ads mode at 390 and 1440px. Rollback: `git revert` this commit.
- 31 Dec 2026: footinj-b.js, marker TT TYPESET NUDGE. Every article with at least 1,200 characters of text gets one slim link to the daily word game at /games/typeset, at the end of the article text (before its Read next or Sources section when it has one). Not shown on /games pages. Kill switch `?ttty=0`. Same commit: the games-hub layout script now treats every card with a score line as a scoring game (Typeset is the fifth), instead of assuming the first four. Rollback: `git revert` this commit.
- 31 Dec 2026: footinj-b.js, marker TT TYPESET HUB. On /games, Typeset becomes the fifth scoring game: its card is added after World Explorer, and the summary tiles are recomputed from the five per-game day records (score out of 25, games played of 5, combined streak). The dashboard script itself (in the footer section code block) is unchanged. On the homepage, a Typeset link is added to the Play a little longer strip. Kill switch `?tttyh=0`. Rollback: `git revert` this commit.
