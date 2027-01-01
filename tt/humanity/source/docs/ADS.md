# Advertising: Journey by Mediavine

## What was checked on 1 January 2027
| Check | Result | How |
|---|---|---|
| Wrapper on existing game pages | Present once on `/games`, `/games/typeset`, `/games/imposter`, `/` | Page source |
| Wrapper on Humanity pages | It is site-wide, so new pages inherit it. Humanity adds no ad code. | Site header code |
| In-content target | `.blog-item-content .sqs-html-content` (one selector for the whole site) | Live wrapper settings |
| `content_desktop`, `content_mobile`, adhesion desktop/tablet/mobile | All on | Live wrapper settings |
| `ads.txt` | Redirects to `adstxt.journeymv.com`, returns 200 | Request |
| Content hints | **Not used.** Journey support says hints don't work on Journey and that one hint stops every other in-content ad on the page. | Journey community answer |
| Custom ad set-ups | Not supported by Journey | Journey help centre |

## How the pages are built for it
The written guide under each board uses the same container classes as your articles, so Journey's own targeting can find it. In the live page shell each page has exactly one target with 10 to 13 paragraphs. The board, controls and results sit outside it, so automatic placement cannot put an ad inside a game. There are no placeholders, manual refreshes or reserved empty boxes.

The sidebar ad needs `.tt-rail__in`, which Humanity pages don't have. Expect in-content plus the bottom adhesion ad.

## Verification matrix
A loaded script is not proof of an ad. Nothing below is marked verified without a rendered creative.

| Page | Phone 390, consent given | Desktop 1440, consent given | Consent declined | Ad blocker |
|---|---|---|---|---|
| `/humanity` | UNVERIFIED: not live | UNVERIFIED: not live | UNVERIFIED | Plays normally (ad hosts blocked in the live shell) |
| `/humanity/same-brain` | UNVERIFIED: not live | UNVERIFIED: not live | UNVERIFIED | Plays normally |
| `/humanity/beat-humanity` | UNVERIFIED: not live | UNVERIFIED: not live | UNVERIFIED | Plays normally |
| `/humanity/experiments` | UNVERIFIED: not live | UNVERIFIED: not live | UNVERIFIED | Plays normally |

Journey only serves on the approved domain, so the preview address cannot show ads.

## To complete it after release
For each page and size: clean browser, accept advertising consent, scroll slowly once to the end. Record date, URL, size, wrapper count, ad request, creative or no-fill, rendered size, any overlap and a screenshot. Repeat with consent declined. Don't click ads and don't reload repeatedly.

If no in-content ad appears but the bottom ad does: confirm `document.querySelectorAll('.blog-item-content .sqs-html-content').length` is 1, wait 24 hours for Journey to crawl the page, then ask Journey support to recrawl the URL. If nothing appears at all, check page-level exclusions in the Journey dashboard.
