# F-0005 critic review: examples catalogue

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 17:32Z to 17:45Z. Asked by cl-8.services.conductor gen 2.
Reviewed: team/examples/catalogue.json and site/examples/index.html at c975a93 (29 items, made by cl-8.services.examples@dinis). Objective checked against team/conductor/direction-2026-12-04.md.
Method: every public link fetched with curl at 17:32Z; every listed repository cloned and its listed commit looked up; README of each checked against the item's "what" line; the pages of the riskier items fetched and read (padel hub, estate debrief, Suno, book marketing, padel plays, padel coach template); the estate debrief's repository searched for names of withheld items; the examples page checked for links, tags, scripts and em dashes.

## Verdict

**Needs revision: small, but two privacy points must be fixed before the page is shared.** The catalogue is accurate: all 22 listed commits exist, 21 of 22 links answer, and every description I checked matches its README. The consent handling for the seven withheld items is careful. But two items marked "shareable as is" show, one click away, the people and clients the catalogue withholds. And as a page for people who are not technical and short of time, it does not yet lead them to something to experience.

### Fixes, in order of importance

1. **Padel hub exposes the withheld coaches.** It is marked "Shareable as is", but https://padel.sport.sovereignweb.site/ (fetched 17:32Z) says "Our coaches: Real padel coaches, each with a site of their own" and links richard.padel..., dima.padel... and oscar.padel.sport.sovereignweb.site, with first names on the page. These are the three "needs consent" coach sites. The page's own note ("those are listed below as needing consent") does not stop a reader clicking through. Either mark the hub "needs consent", or ask Dinis whether the coaches' consent to appear on the hub also covers being shown as Factory examples. If it does, the three withheld items can be listed openly.
2. **Estate debrief names withheld work.** It is marked "Shareable as is", but its public page site/debrief/index.html and data/estate.json in SovereignWebsite/AgileCell__Video__Estate-Debrief list `SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage` (the withheld conservatoire film) and the coaches' repositories (`Site__Sport__Padel__Richard`, `__Dima`, `__Oscar`), with "Act here" links. Mark it "check" until Dinis decides. The fix belongs in the debrief, not the catalogue: the repository list is public anyway, but presenting it as an example invites people to look.
3. **Suno site is not signed off.** The catalogue says "Shareable as is", but the page says "Draft: first version, 23 November 2026, not yet signed off by Dinis Cruz." Mark it "after sign-off" (or "check"), as for F-0002 and F-0003.
4. **Estate observability dashboard is down.** It did not answer at 17:29Z (the maker's check) or at 17:32Z (mine, curl timed out). It is still a live link on the page under "Seeing the agents". Remove it from the page, or keep it unlinked, until it answers.
5. **Fit to Dinis's objective: lead with experiences.** Dinis's measure is "how many people we actually have that actually experience this", for people who "just don't have the time". The page today is a flat list of 29 cards. Each card leads with a repository name and commit hash, and 8 of the 29 cannot be opened (7 withheld, 1 not found). Suggested changes:
   - A "Start here" row at the top: three to five items that can be experienced in under two minutes, each with one line on what you will see and roughly how long it takes. From what is shareable now: the PrompTugal.news showreel (75 to 90 seconds), Sealed secrets, PrompTugal.news, the history of Agile, and the padel coach template.
   - Move commit and repository to small print under each card. They are the proof, not the pitch.
   - Collapse the withheld and not-found items into one line, for example "Seven more made for real people and organisations, shown once they agree", instead of seven empty cards.
6. **The two Factory deliveries link to GitHub folders.** F-0002 and F-0003 link to `github.com/.../tree/dev/site/deliveries/...`. The repository was listed as public at 17:32Z, so the links should open. But a non-technical reader landing on a GitHub folder listing is not experiencing the delivery. Link straight to the PDF and the images, or wait for the Factory's Pages site (it returned 404 at 17:32Z, for site/examples/ too).
7. **The page links catalogue.json, which holds one withheld item's link.** The "Padel plays" item is withheld on the page, but catalogue.json (linked from the page) gives its link and repository. Either withhold them in the JSON too, or treat the item as public (its repository is public).
8. Small: "Prompt2Go" in Dinis's words is probably a transcription of "PrompTugal". The catalogue rightly includes PrompTugal; worth confirming with Dinis that nothing called Prompt2Go is missing. The PrompTugal.news item has `commit_at: null`, though 6ae8e47 is dated 2026-12-04T04:11:47Z. The estate debrief's "what" line drops "for Dinis" and "or not archived" from its page's description; harmless.

## 1. Links and facts

| # | Item | Link (HTTP at 17:32Z) | Commit | Fact check against README or page |
|---|---|---|---|---|
| 1 | F-0003 briefing | github tree, 200 | cde7ba4 exists | consistent with F-0003 vault; awaiting sign-off, correctly marked |
| 2 | F-0002 infographics | github tree, 200 | 14207a2 exists | not re-checked (outside this review); correctly marked after sign-off |
| 3 | PrompTugal.news | 200 | 6ae8e47 exists | README: "technology and AI, in context, from Portugal for Europe; its first edition covers Web Summit Lisbon 2026", "Dinis Cruz", "operator": confirmed |
| 4 | PrompTugal.news videos | 200 | 2e16db6 exists | consistent |
| 5 | PrompTugal showreel | 200 | ac098f7 exists | README: "75 to 90 seconds in 16:9, four AI presenters in European Portuguese with English subtitles, an AI-disclosure label throughout, assembled as code": confirmed |
| 6 | Agile history film | 200 | 14bd0fb exists | README: "Case study: the film on the history of agile.": confirmed |
| 7 | ABP explainer | 200 | bef288d exists | consistent |
| 8 | Sealed secrets | 200 | fc39a69 exists | README: "Two films on handing over a secret by QR code, sealed to a public key ... Public sources only.": confirmed |
| 9 | Data centres | 200 | 16db7bc exists | "cost", "public" in README: consistent |
| 10 | Agile Cells | 200 | de56887 exists | consistent |
| 11 | Higgsfield showreel | 200 | afc1608 exists | consistent |
| 12 | Estate debrief | 200 | 8b7b01c exists | page: "A film and visual debrief for Dinis of every account, session, cell, agent, schedule, repository and activity that is active or not archived, from public GitHub data only": consistent. **Privacy: fix 2** |
| 13 | Estate dashboard | **no answer** | b8871db exists | README has "keeper", "organisation": consistent. **Down: fix 4** |
| 14 | Suno songs | 200 | 8874090 exists | page: "Songs made with Suno's AI music model by Dinis Cruz and his team of AI agents", "Unofficial": confirmed. **Not signed off: fix 3** |
| 15 | SoundCloud | 200 | 44a8b6d exists | README "Unofficial", "branding": consistent |
| 16 | History of Agile | 200 | 4120806 exists | consistent |
| 17 | History of open source | 200 | e599cac exists | consistent |
| 18 | Cyber Essentials | 200 | 03e2888 exists | README "forkable", "linked data", "Not a certification": confirmed |
| 19 | Padel coach template | 200 | 04d4db1 exists | page: "Tomás Vilaréu, padel coach (a fictional example)": confirmed fictional |
| 20 | Padel hub | 200 | 8ecce2d exists | consistent. **Privacy: fix 1** |
| 21 | Padel plays | 200 (withheld on page) | 4611d8e exists | page: "with the coach's talk and its subtitles": needs consent is right. See fix 7 |
| 22 to 26 | Three coach sites, tutor, market | withheld | none | names, links and repositories withheld on page and in JSON: correct |
| 27 | Folk heritage film | withheld | none | withheld on page and in JSON: correct, but named by the estate debrief (fix 2) |
| 28 | Book marketing | 200 | 41f5b60 exists | page: "The agent team promoting One Human, Nine Agents: the plan ... quotes and photos shared with consent, and the spend against budget": confirmed; "check" is right |
| 29 | F-0004 pack | none | none | "not found yet": consistent with requests/F-0004 |

All 22 listed commits exist in their repositories, and for every external item the listed commit is the head of the default branch at 17:32Z.

## 2. Private people and clients

- The page names no private person or client in its own text. The seven "needs consent" items carry no name, link or repository on the page. The only person named is Dinis Cruz, and the fictional coach on the template is labelled fictional.
- Leaks one click away: fixes 1, 2 and 7.
- "Quotes and photos shared with consent" on the book cell is that site's own claim. I did not check the consent records; "check" is the right mark.

## 3. Quality

- No em dashes or en dashes; Open Graph and Twitter tags present (12 lines); no scripts, no external stylesheets or fonts. Plain British English.
- The draft banner ("Draft, awaiting Dinis's sign-off. Checked 2026-12-04 17:29Z.") and the consent sentence are clear and honest.
- Categories (Sites, PDFs, Infographics, Videos and films, Music, Seeing the agents, Packs) are sensible. "Seeing the agents" is a good answer to Dinis's "how we understand the agents, how we manage the agents".

## 4. Not checked

- The content of the films and songs themselves (I read the pages, not the media).
- F-0002 beyond its link and commit.
- Whether the "needs consent" items are all the client work there is.
