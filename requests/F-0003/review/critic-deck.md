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
