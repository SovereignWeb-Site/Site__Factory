# F-0005 critic review, third pass

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 17:38Z to 17:43Z.
Reviewed: 7c6b14a (after cac2ffd and e53d93b), against critic-2.md (86087a0).
Method: every link on site/examples/index.html listed; catalogue.json read item by item; each film cell's /video/ page fetched at about 17:40Z and searched for "approved", "release", "signed" and its stated length.

## Verdict

**Ready for Dinis once two small fixes are made.** The new work is good: Start here is now measured and says how each figure was measured, the four films with no approved version were downgraded, and the Prompt2Go question is in request.json. But the fix from critic-2.md is still not made, and the new "approved version" rule is not applied to one film.

### Fixes

1. **Still open from critic-2.md: unlink the estate debrief.** Line 86 still links `https://estate-debrief.video.cells.sovereignweb.site/`. The same now applies to the four films just marked "check" (lines 71 to 74 still link the showreel, ABP explainer, Sealed secrets and Data centres) and to book marketing (line 59). Simplest rule for build.py: link only items marked "yes", plus the relative links to F-0002 and F-0003 (the whole page awaits sign-off).
2. **Higgsfield showreel fails the same test.** It is still "yes", but its video page says: "No version is approved yet, so there is no release." Mark it "check" like the other four.

### To confirm (not blocking)

3. **The two films now at the top of Start here.** Agile Cells' video page says nothing about approval either way. The history of Agile's page says "the last line now says the review is signed off by him", but also "The film is hosted there too, once a version is signed." They pass the test the maker used (no "No version approved yet" line), but Start here is the first thing a visitor opens. Worth one line from Dinis, or the film keeper, that these two are fine to lead with.

## What I confirmed

| Point | Result |
|---|---|
| Four films "check" | Their /video/ pages each say "Versions No version approved yet." (PrompTugal showreel, ABP explainer, Sealed secrets, Data centres): confirmed. |
| Agile Cells, the film: "about 82 s" | Page: "a vertical film of about 82 seconds" and "82 s": confirmed. |
| The history of Agile, the film: "about 3 min" | Page: "The history of Agile in about three minutes: fifteen scenes": confirmed. |
| PrompTugal.news "1,003 words", padel template "19 words", load times | Measured by the maker with Playwright and labelled as such, with the method stated; not re-measured by me. |
| Prompt2Go question | request.json: "Does \"Prompt2Go\" in your words mean PrompTugal (PrompTugal.news)? The catalogue assumes so.": confirmed. |
| Privacy | No coach name, padel film link or the conservatoire's initials in the page or the JSON; padel hub not linked: still holds. The debrief link (fix 1) is the one path left to the withheld names. |
| Form | No em dashes or en dashes, no scripts. |

## Addendum, 17:46Z: 8284090

- Fix 1: **done.** build.py now links only items marked "yes" (and the relative F-0002 and F-0003 links). The page has no link to the estate debrief, the four "check" films, Suno, book marketing or the dashboard. No link to the estate debrief, the padel film or the padel hub, and no withheld name, anywhere in the page.
- Measurement method: team/examples/measure/measure.js launches Chromium at 1280x800, times to the `load` event, and counts the words of `main` (or `body`) innerText. That matches the method stated on the page.
- Fix 2: **still open.** The Higgsfield showreel is still "yes" and linked; its video page says "No version is approved yet, so there is no release." (The 8284090 message predates critic-3.)
- Verdict at 8284090: **ready for Dinis once the Higgsfield showreel is marked "check".** The Agile films' approval (point 3) is still worth one line from Dinis or the film keeper.

## Final, 17:40Z: 03321bf

- Higgsfield showreel: now "check", with the page's words quoted in its note, and unlinked. **Done.**
- Still holds: only "yes" items and the F-0002 and F-0003 deliveries are linked; no withheld name or link in the page; no em dashes or scripts.
- The two Agile films carry an honest note, and request.json asks Dinis: "Are the Agile Cells film and the history of Agile film approved to show?"
- **Verdict: ready for Dinis.** His two questions in request.json (Prompt2Go, and the two Agile films) are his to answer at sign-off.
