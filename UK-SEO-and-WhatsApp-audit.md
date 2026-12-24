# Sky Glass IPTV UK search and WhatsApp audit

**Decision:** Fix the subscription offer, measure actual WhatsApp enquiries, and give buyers a clearer path from search to a plan. The strongest evidence is limited Google traffic and contradictory offer details. The available data cannot establish the percentage of visitors who abandon WhatsApp.

## 1. What Search Console shows

| Supplied view | Clicks | Impressions | CTR | Average position |
|---|---:|---:|---:|---:|
| Three months selected, plotted dates 6–22 December 2026 | 29 | 491 | 5.9% | 16.7 |
| Latest 24 hours shown | 0 | 10 | 0% | 16.4 |

The larger view shows Google already finding the site. There were only 29 opportunities from recorded Google clicks, some from people looking for an app or help. As an illustration, even one new chat for every ten of those clicks would produce about three chats. Actual visitors from referrals, direct visits and other sources could change the picture substantially. The screenshots show no UK country filter, no device split and no WhatsApp activity. One quiet day does not establish a decline. Average position combines searches and pages.

| Visible search | Clicks / impressions | Interpretation and next check |
|---|---:|---|
| sky glass iptv | 7 / 93 | 7.5% CTR. This one phrase supplied nearly a quarter of all recorded clicks. Inspect which URL receives UK mobile impressions before changing the homepage title. |
| sky glass iptv subscription | 0 / 28 | Clearest visible opportunity with purchase intent. Filter this exact query, then open Pages and compare position by URL. If the plan page ranks poorly, work on relevance and internal links. If it already ranks prominently, examine the displayed title and offer. |
| sky glass iptv reseller | 1 / 12 | Business enquiries belong to the reseller page and a separate WhatsApp label. |
| sky glass tv app; sky glass app; skyglass app | 1 / 11, 1 / 8, 1 / 5 | Mixed download, device and brand intent. An app visitor may already have a subscription. Offer setup first and a trial only where relevant. |

The screenshot displays ten of 41 query rows. The full query mix, UK-only CTR and any overlap between landing pages remain open.

## 2. Where a UK buyer can lose confidence

**The subscription search result promises two discounts.** The live HTML title advertises 75% off. Its description says 15%, and the Standard card shows £10 reduced to £8.50. The annual offer is £42.50, equivalent to about £3.54 per month. This is the first content change to make because it affects the page built for the exact purchase query already receiving impressions. Suggested title, if prices are current: **Sky Glass IPTV Subscription UK | Plans from £8.50 for 1 Month**. Put the annual total and billing period together wherever the monthly equivalent appears. Google can choose its own displayed title. [Live subscription page](https://skyglassiptv-app.com/sky-glass-iptv-subscription/)

**The trial promise changes as the buyer reads.** The homepage offers a 24-hour free trial and opens a prefilled WhatsApp request. The subscription page later asks customers to confirm whether a trial is available. Use one accurate offer at every entry point. State eligibility, duration, what the visitor can test, and what happens when it ends. If trials depend on availability, label the button “Check trial availability on WhatsApp”. [Homepage](https://skyglassiptv-app.com/) · [Subscription page](https://skyglassiptv-app.com/sky-glass-iptv-subscription/)

**The plan comparison leaves the buyer with homework.** Prospects are advised to ask about simultaneous streams, payment and renewal. Put the verified answers beside each order button. The minimum comparison is total price, billing term, simultaneous screens, what Premium adds, renewal terms and the relevant refund conditions. Your policy already describes conditional seven-day eligibility. Link to it at the decision point. Keep the plan-specific WhatsApp prefill, which already carries the tier, duration and price. [Plans](https://skyglassiptv-app.com/sky-glass-iptv-subscription/) · [Refund policy](https://skyglassiptv-app.com/refund-policy/)

**Brand and service identity need to be clear before payment.** The site markets an independent subscription under a name also associated with Sky hardware. The disclaimer explains the relationship. Add a short independent-provider statement near the offer, identify the operator and explain who takes payment and provides support. The homepage asks why millions trust the service. Retain that claim only with evidence tied to this business. Check permissions and redact identifying details in customer chat screenshots. Verify content rights before naming channels as included. [Homepage](https://skyglassiptv-app.com/) · [Disclaimer](https://skyglassiptv-app.com/disclaimer/)

## 3. What competing UK-facing pages do differently

| Competitor | Observed difference | What to take from it |
|---|---|---|
| [skyglasstv.com](https://skyglasstv.com/) | Its main “Get Started” action opens pricing. Plan links identify durations and options for one through four screens and lead to individual products. The homepage has seven H2 sections against your sixteen. | Keep WhatsApp ordering, but let a customer pick a supported screen count and term before opening chat. Give the homepage one obvious next step. |
| [skyglassiptv.com](https://skyglassiptv.com/sky-glass-iptv-subscription/) | Its UK plan page groups prices by connection count. It lists £12 for one month on one device, £20 for two and £25 for three. Your £8.50 headline is already lower than its listed entry price, although package contents may differ. | Test clearer package information before discounting again. Explain what the buyer receives for the price. |
| [IPTV UK Trial](https://www.iptvuktrial.com/smart-tv-devices/sky-glass-iptv/) | A device guide addresses a different searcher asking whether IPTV works on an actual Sky Glass television. | Add a short, verified compatibility answer to the installation guide. Distinguish owners of Sky Glass hardware from people looking for an Android app or buying a subscription. |

These comparisons describe published offers. The reported number-one position for skyglasstv.com was not independently reproduced in a location-controlled UK Google result. Search rankings, traffic, backlink quality and competitor sales cannot be inferred from their copy. Record the exact query, UK location, device and ranking URL when comparing results.

## 4. Technical and on-page findings

| Check | Finding | Priority |
|---|---|---|
| Crawl and index eligibility | All ten live sitemap URLs returned HTTP 200, with index/follow HTML directives, self-referencing canonicals, distinct titles and one H1 each. Production robots allows crawling and points to the sitemap. A fabricated URL returned 404. The subscription URL without its final slash resolved to its canonical URL. | Keep these settings. Use Search Console Page indexing and URL Inspection to verify Google's selected canonical and indexing status, especially for the homepage and subscription page. |
| Host consistency | HTTP on the bare domain resolved to HTTPS. A verified HTTPS request to the www hostname failed certificate hostname validation. The project defines a www redirect, but a browser needs valid TLS before receiving it. | Add or correct the www hostname and certificate at the host, then verify a permanent redirect preserving the path. This can lose visitors using www. Its effect on current traffic is unknown. |
| Content architecture | The homepage combines pricing, device installation, reseller sales, support and trial requests. Its main pricing CTA jumps to its own pricing section even though there is a dedicated subscription page. | Give the homepage a short summary with a prominent link to the subscription page. Keep detailed pricing there. Route setup and reseller visitors to their existing pages. Confirm query overlap in Search Console before consolidating further. |
| Mobile performance | The homepage returned about 421 KB of HTML before compression and referenced 13 external script tags. The subscription page returned about 307 KB and referenced 13. These figures exclude subsequent asset downloads. Google's public mobile PageSpeed endpoint returned HTTP 429. | Measure both pages on mobile, including when the first CTA appears and responds. Check field LCP, INP and CLS if available. Asset sizes alone establish neither a failed Core Web Vitals assessment nor a ranking cause. |
| Structured data and freshness | The subscription source defines breadcrumbs and FAQ markup. The sitemap source gives all ten URLs the same fixed modification date. | Validate breadcrumb markup on the deployed URL. Update modification dates when a page changes materially. Both tasks come after correcting the offer. |

Crawl references: [robots.txt](https://skyglassiptv-app.com/robots.txt) · [sitemap.xml](https://skyglassiptv-app.com/sitemap.xml) · [homepage](https://skyglassiptv-app.com/) · [subscription page](https://skyglassiptv-app.com/sky-glass-iptv-subscription/)

## 5. Why WhatsApp needs its own funnel

The live homepage HTML contains 16 WhatsApp links and the subscription page contains 14, including repeated placements. The homepage trial anchor exists. The main trial and plan links point to the configured UK number with an encoded message. A missing WhatsApp button is an unlikely explanation. Opening that link still leaves the visitor to press Send. The audit did not send a message or verify inbox delivery.

The contact form requires a name, email and message, then opens WhatsApp. A customer can enter all that information and still leave without contacting the business. Offer a direct “Ask about a plan” action beside the price. Keep the longer form for support cases that benefit from those details. On mobile, check that the intended business profile, plan, price and message appear. Test the desktop handoff separately. [Contact page](https://skyglassiptv-app.com/contact/)

The project already implements GA4 `whatsapp_click` for links, with page path, button text and placement. The form uses `window.open` and a separate `form_submit` path. Counting only link clicks misses that route. Adding every event can double-count a person. Verify both paths in GA4 DebugView, including the fallback link, and group by session. Do not send names, phone numbers or message text to GA4.

| Weekly number | How to obtain it | What it tells you |
|---|---|---|
| UK Google clicks to homepage and subscription page | Search Console, country = United Kingdom, split by landing page and mobile/desktop | Whether enough prospective buyers arrive |
| UK organic sessions with a trial/order handoff ÷ UK organic sessions on those landing pages | GA4, counting each session once and separating support/reseller events | Whether the offer gets visitors to open chat |
| New sales conversations received | WhatsApp Business labels for new trial, plan enquiry, support and reseller. Use distinctive short prefilled text for site enquiries. | Whether taps become sent messages. Attribution is approximate if users edit the text or return later. |
| Trials activated, paid orders and median time to first human reply | Weekly inbox/order tally with one row per new prospect | Whether the biggest loss comes after the message, during activation or at payment |

## 6. Order of work

1. **First 48 hours:** Correct the 75%/15% discrepancy, agree the real trial conditions, repair www HTTPS, and test trial/order/form handoffs on Android, iPhone and desktop. Save a baseline before changing copy.
2. **Week one:** Put the verified screen allowance, total charge, renewal terms and support identity next to each plan. Shorten the homepage buying path. Use the existing subscription page as the main destination for pricing and the installation guide for app/setup traffic.
3. **Weeks two to four:** Review the UK query-by-page and device data weekly, alongside WhatsApp sales conversations. Improve the page already receiving impressions for each intent. Prioritise one tested device answer with original screenshots over publishing more near-identical keyword pages.
4. **At 28 days:** Compare equivalent UK periods using raw counts alongside rates. If impressions stay low, investigate indexing, query coverage and relevant referring sites. If buyer visits grow but handoffs stay flat, revisit the offer and mobile layout. If handoffs grow but conversations do not, test the WhatsApp transfer. If conversations grow but orders do not, review replies, trial activation and payment friction.

**Evidence still needed to quantify the loss:** UK-filtered Search Console exports by query, page and device for the last 28 and 90 days, Page indexing and Links reports, GA4 organic landing sessions and events, and an anonymised weekly WhatsApp and order tally. The audit used live public HTML, project source, competitor pages and the four supplied screenshots. It did not measure visual mobile usability, verify inbox delivery, inspect private analytics or establish a backlink or ranking penalty. Only this report was added to the project.
