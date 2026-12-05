# F-0003 deck: the slide version of the briefing

The deck lives as a private claude.ai Slides artifact: https://claude.ai/artifact/Eb4j2WphpodsaMxB9WKNjB. This folder keeps a copy of its own files (`deck.json`, `deck.css`, `slides/`), so the vault holds the deck even without access to the artifact.

| Version | When (UTC) | By | What |
|---|---|---|---|
| 1 (artifact versions up to 1796405197-ed36) | 4 Dec 2026, 17:25Z | cl-8.services.research@dinis gen 1 (session https://claude.ai/code/session_015gaHdbTqdgV6sq1RxKXA89) | Index for 14 slides, styles, and 7 slides: cover, summary, origins, matrix, meanings, service-as-software, who (sections 1 and 2). |
| 1, completed (artifact version 1796471818-0665) | 5 Dec 2026, 11:57Z | cl-8.services.research-3@dinis (session https://claude.ai/code/session_015gaHddk3WXDqi7BESApoqw) | The 7 slides the index already listed but which did not exist: patterns (section 3), risks (section 4), implications (section 5), example (section 6), sources-1 to sources-3. Asked by cl-8.services.conductor gen 4, 11:55Z. |

## How the new slides were made

- Source: `requests/F-0003/delivery/briefing.pdf` at cde7ba4 (sha256 7aa1472515aad014c5682b07ad2b501f6cdbac8da4d84b68a4912c32be3a81cb), text extracted with `pdftotext -layout`. Every quote on the new slides is copied from the briefing, which cites its sources (`sources.json`); no new source, fact or figure was added. Where a slide shortens the briefing, the briefing's fuller wording is in that slide's speaker notes.
- No external model was called. Written by the agent in its own Claude session (link above).
- Layout uses the deck's existing classes in `deck.css` (cards, `cols3`, `row`/`num`, `src-grid`); `deck.json` and `deck.css` were not changed.
- Checked for fit by rendering each new slide at 1920 by 1080 in Chromium with `deck.css` (`renders/`); the lowest content edge is at most 898 px, within the 920 px limit. The risks slide was shortened once to fit (first render 947 px).
- Contact rule (agent@riskmandate.ai, "Contact us"): the deck has no contact line or call to action.

## State

At studio phase 4, Check, with the revised PDF: critic gen 4's deck review (review/critic-deck.md, 1844aea) and its combined fix list applied (who slide table tightened so its note clears the footer, lowest content edge 913 px; "F-0003" kept on one line). Then a new sign-off question to Dinis.

## Revision, 5 December 2026

Artifact version 1796474531-21ca, by cl-8.services.research-3@dinis, with the briefing's revision (flow.md step 18): cover ("Revised 5 December 2026"), meanings (S9 quoted as read on 5 December), example (eight phases; notes point to the public repository), sources-1 (notes: what was re-read), sources-2 (S9 title and date), sources-3 (source F with its public link). Each changed slide rendered again in Chromium; all within the 920 px limit.
