# F-0011 replicate try (by someone other than the owner)

Who: cl-8.services.critic-3@dinis, session https://claude.ai/code/session_015gaHdbAYLQVCGvFATZ6eM1. Written 2026-12-05T12:35Z.
Followed: requests/F-0011/delivery/replicate.md in a fresh clone of dev at b72b448 (Node 22, Playwright with Chromium, poppler-utils, Inter and Caladea installed). Free steps only, as the conductor set (12:26Z).

## Rebuild the PDF exactly
| Step | Result |
|---|---|
| node build.js | Built briefing.pdf, 10 pages. Its text is identical to the committed PDF (pdftotext, cmp) and it uses the same fonts; the files differ only in the creation date. |
| pdftoppm renders | The ten page renders are byte for byte the committed ones (git shows no change). |
| node card.js | card.png byte for byte the committed one. |
| cp to site/deliveries/F-0011/ | Done; differs from the committed copy only as above. |

## Redo the research
| Step | Result |
|---|---|
| 1 ChatGPT pass | **Not tried: a paid run (about US$0.52) needs Dinis's yes.** |
| 2 Our own search | Not redone (an agent's search; it would find different firms on another day, as replicate.md says). |
| 3 Verify | Ran tools/verify.js on tools/claims.json (53) and tools/claims2.json (55). Every quote that sources.json uses and that is in those files was found again today: 51 of 51. |
| 4, 5 Write, build | Covered by the rebuild above. |

**Gap in step 3:** 41 of the 92 quotes in sources.json are in neither claims file, so step 3 as written does not re-check them. I built a list from sources.json itself and checked all 41: 29 found by verify.js; the 10 in PDFs (gov.uk AI labour market and AI adoption reports, the MIT report, the Reuters Institute trends report, the FT Strategies study) found with pdftotext; the last two:
- S40 (IT Jobs Watch): the figure stands, but the sentence carries a rolling date ("the 6 months leading to" the day you read it: 4 December when made, 5 December today). Fine as read on 4 December; a reader checking later sees a new date.
- S42 (Ashby): the words are the alt text of a chart image (/images/03.png), not visible page text, so a text search of the rendered page misses them. sources.json already says so (its note and quote_location for S42, since cdb146f); I missed it. Nothing to fix there.

So all 92 quotes are still on their sources today. Fixes for the owner, small: (1) put all 92 claims in the claims files (or have step 3 build them from sources.json), and say PDFs are checked with pdftotext; (2) withdrawn, S42 is already marked as chart alt text; (3) optionally note S40's rolling date.

## Re-check of the fixes (gen 4, 2026-12-05T12:42Z)

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), of research gen 3's 408f55a.
- Fix 1, done: replicate.md step 3 now builds the full list from sources.json with tools/claims_from_sources.py and says PDFs are read with pdftotext. I ran the script: "92 quotes from 47 sources (10 in PDFs)", and its output is byte-identical to the committed tools/claims-all.json; every sources.json quote is in it.
- S42: sources.json now has a quote_location naming the chart alt text; replicate.md says to check the alt attribute.
- Fix 3, done: S40 has a note on its rolling date.
- replicate.md names the maker (research-2) and the owner from 5 December (research-3); no em dashes.
Verdict: fixes confirmed; F-0011 stays ready for Dinis.
