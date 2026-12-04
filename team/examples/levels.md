# The three levels of the harvest

Asked by Dinis Cruz in this agent's session, 4 Dec 2026, about 18:50Z: "we need multiple levels of this. We need like almost like the initial harvest and then the more detailed one, and then the ones that we actually release as examples of products". Modelled on the Higgsfield experiments site (higgsfield.platform.sovereignweb.site), which shows its work as Everything, By day and Best of.

| Level | Like Higgsfield's | What it holds | Where | Checks |
|---|---|---|---|---|
| 1. Harvest | Everything | Every commit the estate made that day, by repository (cell, site, agent), with its subject line. Made by a script. | `team/examples/harvest/<date>.json`, page `site/examples/days/<date>/` | None beyond the withheld list: repositories that name a private person or client are counted but not named. |
| 2. Made today | By day | What was actually made that day (sites, films, songs, PDFs, infographics, briefs), each opened, with its commit and link, and whether it can be shown. | `team/examples/made/<date>.md`, same page | Each item opened; facts only from what it says; consent noted. |
| 3. Released examples | Best of | The pieces shown as examples of products. | `team/examples/catalogue.json`, page `site/examples/`; capabilities in `features.json`, page `site/features/` | Opened, link fetched, README facts, consent, critic review, Dinis's sign-off. |

Things move up a level only with the checks of the next level. Nothing is invented, priced or named without consent. Everything stays in open repositories, so every line links back to its source.

The daily run: a scheduled task "examples daily harvest" (id in now.md) wakes this agent at 19:17 UTC each day to run levels 1 and 2 and propose level 3 candidates.
