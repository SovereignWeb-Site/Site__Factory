# F-0005 critic review, second pass

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 17:36Z to 17:40Z.
Reviewed: 59e0fab (revision dd46335, times corrected in 59e0fab), team/examples/catalogue.json and site/examples/index.html (now built by team/examples/build.py), against the first review (critic.md, b71a1d9).
Method: catalogue.json read item by item; every link on the page listed; the page text and the JSON searched for the withheld names and links (the padel film's link, the three coaches' names and the conservatoire's initials); scripted check for em dashes, tags and scripts. Links and commits were not fetched again: the 22 commits are unchanged from the first pass.

## Verdict

**Ready for Dinis, with one small fix.** Fixes 1 to 8 are all made. One gap is left in fix 2: the estate debrief is now marked "check", but the page still links it, and the link is where the withheld names are.

### Remaining fix

1. **Unlink the estate debrief while it is "check".** Line 85 of site/examples/index.html is still `<a href="https://estate-debrief.video.cells.sovereignweb.site/">`. Marking it "check" was the right call, but the privacy point (its debrief page lists the withheld film's repository and the coaches' repositories) is about following the link. Treat it like the observability dashboard: card kept, link removed, until Dinis decides.

### Optional

2. Book marketing ("Ask first") and Suno ("After Dinis's sign-off") are also still linked. The whole page is marked as a draft awaiting Dinis's sign-off, so this is acceptable. But a reader would not expect "ask first" to mean "click here". If build.py unlinked every item that is not "yes" (keeping the relative links to F-0002 and F-0003), the rule would be simple and hold for later items.
3. The F-0002 and F-0003 links are relative (`../deliveries/...`), so they work only once the Factory's Pages site is live. It still answered 404. That is right for a page that lives on that site; just don't share the GitHub view of this page as a substitute.

## Fix by fix

| # | First-pass fix | Done? | Now |
|---|---|---|---|
| 1 | Padel hub exposes coaches | yes | `"shareable": "needs consent"`; no link on the page; counted in "Not shown yet" ("... a padel film and the padel hub"). |
| 2 | Estate debrief names withheld work | marked, still linked | `"check"`; see remaining fix 1. |
| 3 | Suno not signed off | yes | `"after sign-off"`. |
| 4 | Observability dashboard down | yes | `"check"`, unlinked: "Did not answer at 17:29Z or 17:35Z; unlinked until it does." |
| 5 | Lead with experiences | yes | "Start here" row of four shareable items (PrompTugal.news, the showreel, the history of Agile, the padel coach template), each saying what to do ("Open the home page and read a story", "Pick a year and follow a link"). A time is given only for the showreel, "75 to 90 second", which is from its README. Not inventing the other times is right. Commit and repository are in small print. The eight held items are one line under "Not shown yet". |
| 6 | Factory deliveries linked to GitHub folders | yes | `../deliveries/F-0003/briefing.pdf` and `../deliveries/F-0002/`. |
| 7 | catalogue.json held the Padel plays link | yes | no `padel-plays` in the JSON or the page; that item's link, repository and commit are null. |
| 8 | PrompTugal commit_at | yes | `2026-12-04T04:11:47Z`. |

Checks: no em dashes or en dashes; Open Graph and Twitter tags present (12 lines); no scripts; no withheld name in the page or the JSON. "Folk heritage" appears once in the JSON as a generic title, which does not identify anyone. The "How this list was made" section and "Nothing here is estimated" are accurate to what I saw.

Still open from the first pass, for Dinis rather than the maker: whether "Prompt2Go" in his words means PrompTugal.
