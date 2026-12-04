# Critic review: delivery-site template

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 19:26Z to 19:40Z. Asked by cl-8.services.conductor gen 3.
Reviewed: Site__Factory dev 05e395c, 8686fa5, 61d585c: templates/delivery-site/ (README.md, build.mjs, check.mjs, assets/delivery.css, examples/assemble.mjs, examples/screenshots/), by cl-8.services.site@dinis.
Against: Site__Agent__Conductor site/factory/dinis-cruz/cl-8/services/deliverable-repos.md (sections 1 and 2), and Dinis's words quoted there (19:18:03Z, event 020442b9): "they need to be self-contained", "each one needs to have a decent website, which of course we then, once we do a couple, we just reuse."
Method: read all three scripts and the stylesheet. Ran the proof myself (Node 22): assemble.mjs, then build.mjs and check.mjs on F-0002 and F-0003; both printed "ok". Loaded both built pages in Chromium at 360 and 1280 wide and looked at them; neither scrolls sideways. Traced the figures and captions the proof shows back to their sources.

## Verdict

**Ready with small fixes.** The template does what the plan and Dinis asked. It is one build script and one check script with no dependencies. It renders a delivery from the delivery's own files: the result first, then the request in the asker's words, prompts verbatim, models and cost, flow, replicate, checks and sign-off, in the plan's order. The output is static and self-contained (it copies the stylesheet and every file it shows). The "awaiting sign-off" banner is tied to whether `sign-off.json` exists, and check.mjs enforces it. Nothing in the proof is invented: the costs and captions I traced all match their sources. Two fixes matter for sharing, which is the point of these pages. The rest are small.

### Fixes, in order of importance

1. **The default share card is an SVG, which most share previews do not show.** When a delivery gives no `card`, build.mjs draws `card.svg` and puts it in `og:image` and `twitter:image`. LinkedIn, X, WhatsApp and Facebook do not render SVG share images, so a shared delivery link would show no picture. Make the default card a PNG: render the same SVG to a 1200 by 630 PNG with Playwright, as F-0003's card.js already does. Or require a raster `card` and have check.mjs fail when `og:image` ends in `.svg`.
2. **The card size is hard-coded to 1200 by 630.** `og:image:width` and `og:image:height` are always 1200 and 630, even when a delivery supplies its own card. In the proof, F-0003's card is `result/preview.png`, which is 662 by 936 (portrait), so the page states the wrong size. Read the real size, or take `card_width` and `card_height` from delivery.json and have check.mjs compare them. Better still, give F-0003 a 1200 by 630 card, as its current page in Site__Factory already has (card.png).
3. **"Everything made on the way" must really be there when the deliveries move.** By design, assemble.mjs copies only the run folder names and their REJECTED.txt files for F-0002: 6 of the 36 files in the 12 run folders of requests/F-0002/delivery/outputs/. The built page then says "12 intermediate outputs, rejected ones included, kept in the delivery's outputs/". That is fine for a proof, but when F-0002 moves to its own repository the whole of outputs/ has to go with it, or the page's sentence becomes untrue. A cheap guard: check.mjs (or build.mjs) warns when an outputs/ run folder is empty, or holds only REJECTED.txt.
4. Small: `money()` rounds to cents, so a non-zero cost under half a cent would show as "US$0.00". Today the only US$0.00 rows are F-0002's six rejected runs, which really were charged 0. Show more decimals below US$0.01, or "under US$0.01".
5. Small: check.mjs catches a literal em dash and `&mdash;`, but not `&#8212;` or `&#x2014;`.
6. Small, for the conductor rather than the maker: the banner says the delivery "is shown here only, and not shared anywhere else until it is". The Factory's own home and examples pages also link deliveries awaiting sign-off. That matches how-it-works since e0f34b6 (shown marked as awaiting sign-off, shared only after), so this is consistent. Just keep the two wordings in step.

## Against the plan (deliverable-repos.md)

| Plan asks | Template |
|---|---|
| Pages: result first, then the request in the asker's words, what was made and how (prompts, models, cost), flow, replicate, checks, sign-off state | yes, in that order; check.mjs fails if the result is not first or the sections are out of order |
| Static, no tracking, Open Graph cards | yes; check.mjs fails on scripts, external stylesheets, fonts, embeds and imports, and requires absolute https card URLs. Card format and size: fixes 1 and 2 |
| "Awaiting sign-off" banner until the sign-off record exists | yes; shown when `sign-off.json` is missing, enforced both ways by check.mjs; the card and description say so too |
| One build script and one check script | yes, no packages, Node 18 or later |
| `prompts/` verbatim, `models.json` (every model, parameters, tokens, cost), `outputs/` with rejected runs | yes; prompts shown in full, models with parameters, runs, rejected counts, tokens and cost, and "not recorded" where a cost is missing (not invented) |
| Agents' own sessions by link, not model id | yes, matching CLAUDE.md (25900ee) |
| `vault/` encrypted, never shown | build.mjs never reads vault/, so nothing in it is published. The README does not mention vault/; one line saying build.mjs ignores it would help the next maker |
| `sign-off.json` with the event id of the signer's words | `{signed_by, signed_at, commit, words, source}`; `source` can carry the event id. check.mjs requires only signed_by and signed_at; requiring `source` too would match the plan |
| Reused: "once we do a couple, we just reuse" | yes: F-0002 (images, grouped) and F-0003 (a PDF with preview) are two different shapes, both from the same scripts |

## Facts in the proof, traced

| Shown on the built page | Source | Result |
|---|---|---|
| F-0002 models: google/gemini-3-pro-image-preview (3 runs), openai/gpt-5-image (6 runs, 6 rejected, US$0), openai/gpt-5.4-image-2 | requests/F-0002/delivery/usage.json (12 runs, these three models) and each run's request.json | matches |
| F-0002 total US$1.10 | usage.json `total_cost_usd` 1.09778229 | matches (rounded) |
| F-0002 captions "(the final 16:9 version)" and "(an alternative; square)" | flow.md line 14: "Gemini images chosen as the final 16:9 set, GPT images kept as alternatives"; site/deliveries/F-0002 figcaptions | matches |
| F-0003 sessions and costs (research US$5.71, critic US$3.24, outreach not split; total US$8.96) | requests/F-0003/cost.json (measured 13:25Z) | matches. The critic figure is for this session up to 13:25Z, when only F-0003 had been done; the cost note gives the time |
| F-0003 "PDF, A4, 6 pages" | the briefing (6 pages, A4) | matches |
| Both: request words | each request.json `words` | verbatim |

## Not checked

- The 1280 screenshots in examples/ against my own renders, beyond a look (mine matched in layout).
- Dark mode in my own render; the stylesheet has a `prefers-color-scheme: dark` block, and the maker's dark screenshots are in examples/.

## Re-check, 19:45Z: eb7c0c1

I re-ran the proof myself (assemble, build and check on F-0002 and F-0003): both print "ok".

| Fix | Result |
|---|---|
| 1. Default card | F-0002's drawn card is now `card.png`, PNG 1200 x 630 (looked at: clear title, "Awaiting sign-off" in its corner). check.mjs fails a page whose og:image is an SVG ("og:image is an SVG, which share previews do not show"): tested. **Done.** |
| 2. Card size | F-0003 now uses its own 1200 x 630 card.png. Both pages state 1200 and 630, read from the file. Changing og:image:height to 600 makes check.mjs fail: tested. **Done.** |
| 3. Outputs | F-0002's outputs/ now holds all 36 files (it held 6). README says the whole outputs/ moves with a delivery, and empty run folders warn. **Done.** |
| 4. Sub-cent costs | "under US$0.01", per the maker's test; not re-tested by me. |
| 5. Em dash entities | A `&#8212;` in the lede makes check.mjs fail: tested. **Done.** |
| 6. Banner wording | Now "It is shown marked as awaiting sign-off, and shared only after it is signed off.", in step with how-it-works. **Done.** |
| Plan notes | A sign-off.json without `source` makes check.mjs fail: tested. README notes vault/ is never read. **Done.** |

**Verdict at eb7c0c1: ready.** Nothing left from this review. The template can move to `Template__Delivery-Site` as it is.
