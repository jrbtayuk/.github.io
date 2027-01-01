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

## Verification matrix: 1 January 2027, 20:30-20:50 UK time
James's own Chrome on Windows, UK, one load per page and one slow scroll, no clicks. (Beat Humanity was loaded a second time during a failed attempt to narrow the window.) Consent: GDPR applies, all 11 purposes accepted, 247 vendors. Wrapper count 1 on every page.

| Page | Desktop: in the text | Desktop: bottom bar | Overlap with the board | Phone |
|---|---|---|---|---|
| `/humanity` | Rendered, in a 728x350 box after the fourth section | Rendered, 728x94 | None | UNVERIFIED |
| `/humanity/same-brain` | Rendered, 300x257 | Rendered, 728x94 | None | UNVERIFIED |
| `/humanity/beat-humanity` | Rendered, 300x257 | Rendered, 728x94 | None | UNVERIFIED |
| `/humanity/experiments` | Rendered, 300x257 | Rendered, 728x94 | None | UNVERIFIED |

**Every creative seen was a Mediavine house ad** ("Earn more from every page view", "See what your traffic could earn"). That proves placement and rendering. It does not prove paid demand or revenue. Check impressions and earnings by URL in the Journey dashboard after a few days of real visitors.

Still unverified: phones, consent declined, and dashboard impressions. With ad hosts blocked, all pages play normally on the live site.

## To complete the phone rows
For each page and size: clean browser, accept advertising consent, scroll slowly once to the end. Record date, URL, size, wrapper count, ad request, creative or no-fill, rendered size, any overlap and a screenshot. Repeat with consent declined. Don't click ads and don't reload repeatedly.

If no in-content ad appears but the bottom ad does: confirm `document.querySelectorAll('.blog-item-content .sqs-html-content').length` is 1, wait 24 hours for Journey to crawl the page, then ask Journey support to recrawl the URL. If nothing appears at all, check page-level exclusions in the Journey dashboard.
