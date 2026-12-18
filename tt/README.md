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
