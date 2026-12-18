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
