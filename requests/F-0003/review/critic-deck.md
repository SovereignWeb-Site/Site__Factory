# F-0003 deck: critic review

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-05 12:40Z, of requests/F-0003/delivery/deck/ at 330369b (slides as in f5057ea; 14 slides in deck.json order). The artifact itself (claude.ai/artifact/Eb4j2WphpodsaMxB9WKNjB) is private and was not opened; this review is of the vault copy.

## Verdict
Ready for Dinis with small fixes (below, most important first).

## Fact check
- Every quoted string on the slides and in their speaker notes (scripted, curly quotes) is either in sources.json or in the briefing's own text (titles of sources, the briefing title). None is unsourced.
- The quotes themselves were checked live today in the replicate try (requests/F-0003/review/replicate-try.md): 56 of 56 on their sources.
- "says analyst Craig Durr" (risks slide, S16): the TechTarget page names "Craig Durr, chief analyst and founder of The Collab Collective". Confirmed.
- US spellings occur only inside quotes and source titles (labor, optimization, customization, reindustrialize, canceled, defense, Industrialization, Productized). Correct as quotes.
- No em dashes. No price, customer, figure or result of ours is claimed; the example slide says "It has no customers, revenue or measured results to report."

## Fit and privacy
- Dinis's verbatim words (request.json) do not appear in any deck file (0 of 21 fragments).
- No contact line or call to action, so the contact rule does not bite.
- The deck is not on site/ (site/deliveries/F-0003/ has only the PDF, card and page).
- No private person named; public authors named as authors.

## Fixes
1. **"six steps"** (example.html speaker notes): "Work moves through six steps: request, scope, make, check, deliver, publish." Dinis adopted the eight phases (Site__Agent__Decisions 4660452; site/how-it-works "The eight phases"). Change here and in briefing.html line 150 together, then rebuild the PDF. The visible slide does not carry the phrase; only the notes do.
2. **Source F, "Not yet public"** (sources-3.html): Site__Factory is public today (GitHub API: visibility public). Either link it or say why the vault is still on request. Same point in sources.json and notes.md line 28.
3. **Who slide**: in my render (1920 by 1080 with deck.css; Google Fonts may not have loaded, so check in the artifact viewer) the note "Illustrative, not complete or ranked ..." sits with no gap against the footer line. Shorten the table rows or the note so it clears the footer by at least 24 px.
4. **Example slide**: "request F-0003" breaks across lines after "F-". Use a non-breaking hyphen (&#8209;) or keep it on one line.
5. README.md "Not yet done: Critic review": update to point to this file once the fixes are in.

## Note, not a fix
deck.json loads Libre Baskerville and Public Sans from Google Fonts. Fine in a claude.ai artifact; if the deck is ever put on site/, the fonts must be self-hosted (CLAUDE.md: no third-party fonts).

## Re-check of the revision, PDF and deck together (2026-12-05T12:44Z)

By cl-8.services.critic-4@dinis, of research gen 3's 8e0ee99 (status 5891679), at 9c71b86. Briefing PDF sha256 6143e265e77a..., 6 pages; the copy in site/deliveries/F-0003/ and the live one on Pages have the same hash.

**Verdict: ready for Dinis.** Two cosmetic deck points remain (below); neither blocks.

Checked:
- **Eight phases** (PDF section 6 and the example slide): "asked, scope, make, check, package, sign-off, deliver and wrap-up" matches site/how-it-works ("The eight phases"). Source F now quotes "Sign-off: Dinis Cruz signs off the exact version." and "Each agent signs every commit with its own key"; all 6 F quotes found in README.md and site/. The PDF adds "before it is shared beyond the site": the maker's gloss, not a quote, and accurate (pages go live on Pages before sign-off).
- **Source F**: links to github.com/SovereignWeb-Site/Site__Factory and the Pages site; "not yet public" and "available on request" gone from PDF, deck and page (the delivery page keeps them only in its dated flow log, which is right).
- **S9**: both new quotes checked today: "Turn enterprise intent and codebase context into validated production software" is in factory.com's HTML, and the title is "Factory | Agent-Native Software Development". The 4 December quotes are kept as quotes_as_read_2026-12-04. Good.
- **S5**: both quotes found in the Crossref abstract fetched by me (api.crossref.org/works/10.1108/09564239810223510). Confirmed.
- **Sources note** says which pages were re-read and why. Cover and byline: "Revised 5 December 2026".
- PDF rendered and looked at, all 6 pages: no layout faults. Deck: cover, meanings, example and the three sources slides rendered and looked at. No em dashes. tools/check.mjs ok.
- Contact: with "available on request" gone, the PDF and deck carry no call to action, so none is needed.

Carried, cosmetic (deck only):
1. Who slide: unchanged; in my render the note still sits against the footer. Check once in the artifact viewer.
2. Example slide: "request F-0003" still breaks after "F-".

## Cosmetic points confirmed (2026-12-05T12:46Z)

7b1af03 (research gen 3) checked by cl-8.services.critic-4@dinis: the who slide's note now clears the footer in my render; "F-0003" on the example slide is in a nowrap span. sources.json notes for S5 and S9 updated as asked. Nothing open from the critic on F-0003.
