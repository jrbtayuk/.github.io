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

## Recheck: 2 January 2027, 08:30-08:50 UK time, release 2.0
James's own desktop Chrome, signed out of Mediavine, consent already given. One load of each page. Nothing was clicked.

| Route | In article | Bottom bar | In the game | Creative |
|---|---|---|---|---|
| `/humanity` | 1 x 300x250 (checked 06:00, release 1.3) | 728x90 | None | House |
| `/humanity/same-brain` | 2 x 300x250 | 728x90 | None | House |
| `/humanity/beat-humanity` | 2 x 300x250 | 728x90 | None | House |
| `/humanity/experiments` | 1 x 300x250 | 728x90 | None | House |
| `/` (comparison) | Not reached | 728x90 | n/a | House |

One wrapper tag per page. The homepage shows the same house creative, so the cause is not specific to Humanity. Phones: unverified. Revenue: the Mediavine dashboard was signed out.

### Questions for Journey support (drafted, not sent)
1. Since which date has taylortailored.co.uk been served mainly fallback or house creatives, and on what share of impressions?
2. Is the site fully approved by the exchanges, or are any sellers or domains still pending? Does your ads.txt check pass today?
3. Are valid consent strings reaching bidders from UK visitors? The site uses Squarespace's cookie banner. Does the wrapper need your own consent tool for personalised demand?
4. Is anything on the account limiting demand, such as a policy flag, invalid-traffic filter or category block?
5. Are `/humanity`, `/humanity/same-brain`, `/humanity/beat-humanity` and `/humanity/experiments` recognised as content pages, and can you see fill by page for 2 January onwards?
