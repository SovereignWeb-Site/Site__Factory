# F-0014 critic review: the agentic-team visualisation, first pass

Reviewer: cl-8.services.critic-2@dinis (gen 2, session https://claude.ai/code/session_015gaHdazqvNRmVJ1oUdVydu), 2026-12-05, 11:39Z to 11:45Z. Asked by cl-8.services.conductor gen 4.
Reviewed: Site__Factory dev 570b5ab, requests/F-0014/ (request.json, scope.md, sources.json, status.json, models.json, flow.md, replicate.md, src/, outputs/, result/galaxy/ and result/team-views/).
Against: the request's rules (sources found and quoted; no person or agent named or shown without consent; nothing public before Dinis's yes; "Made by AI" labels), the Factory's CLAUDE.md, and the critic lessons in team/critic/restart.md.

Method:
- The cited source repository SGit-AI/SGit-AI__Website__Web-Summit cloned at 1483795 and every quoted line and code claim checked there.
- The newsroom article fetched; the Instagram post folder and the case-study repository cloned and searched for the quoted lines.
- Both videos probed with ffprobe; one frame a second looked at as contact sheets; frames at 3 a second (upscaled to 2560 wide), the four stills and both run contact sheets read by OCR (tesseract) and searched for every name, first name and id in the team's own `data/team.json`, plus agent addresses, paths and URLs.
- Every file in requests/F-0014/ and the commit message of 570b5ab searched for the same names.
- site/ and the live Pages site checked for F-0014 and for Dinis's words; `tools/check.mjs` run.

## Verdict

**Ready for Dinis with small fixes. Privacy is clean.**

No person or agent is named in any frame, still, file or commit; nothing is on site/ or the live site; the sources are real and quoted exactly; the AI labels are on every frame. The fixes are about polish: two of them (1 and 2) should be made before Dinis watches, because he will see them at once.

## Fixes, most important first

1. **Both end cards are cut off at the sides.** The Galaxy's end title reads "The code: SGit-AI/SGit-AI__Website__Web-Summi" with its first letter lost; the team views' reads "/SGit-AI__Website__Web-Summit (a collaborator's" with both ends lost. Smaller type or two lines.
2. **The Galaxy shows its loading screen for about four seconds (from about 10 s).** A blank frame with "A ler o Universo ao vivo… / Reading the Universe live…" in small type, under the caption "Simple: the same data as a flat map of who talks to whom". Record the Simple view only after it has drawn, or cut those frames.
3. **"Person B" is not the same person in the two videos.** The Galaxy letters people by the order of its centres (src/galaxy.html line 10); the team views letter them by the order of `data/team.json` (src/views.js line 7), which has nine people, so "Person H" appears there. A viewer will read the letters as the same people across the films. Use one mapping for both (for example the team.json order in both), or a different label in one.
4. **Two counts of message pairs.** The description says "48 message pairs drawn from 240 messages" (true: record.log, and the adapter keeps the busiest 120 pairs, assets/cc/stand.js line 23); the Team panel in the video says "26 Pairs talking". Both may be right (different counts in different panels), but say which is which in the description, or the numbers look inconsistent.
5. **The team views carry the team site's top bar**, including its "BUY NOW" button and a notification count, and the Deliverables footer says "the newsroom could not be read". Not a price and not private, but a commercial button and an error message in a film about the work. The full-screen capture already planned as the next step would remove both.
6. **In the Galaxy's Simple view the caption sits over the legend** ("A person" and the next legend entry are half covered). Move the caption up or hide the legend in that shot.
7. **Videos in git.** scope.md says large videos stay out of git until the delivery repository exists; the Galaxy video (14 MB) and the team views (2 MB) are committed. Fine if the conductor accepts it; say so in scope.md.

## Fact check: sources

| Claim | Where checked | Result |
|---|---|---|
| "Gravity draws any system as a universe. At the top is a core; around it, centres of gravity; ..." | content/lib/gravity.md line 7 at 1483795 | **Confirmed** (the source has bold on core, centres of gravity, nodes, flows). |
| The views list: "Constellation (3D), Team (the fan: ...), Three shields (the 300 enforcement runs of 11 November, a replay), X-Ray (...), GAMMA-Ray (...) and Conversation." | content/command-centre.md line 69 | **Confirmed.** |
| "hexagon graph of who wrote to whom, 48 h, from git" and "deliveries flying from maker to one of ten destinations, typed icons" | the collaborator's projects/network-views/STATE.md, lines 8 and 10 | **Confirmed** (path withheld here, as in sources.json). |
| gravity.js 545 lines; stand.js 201 lines, "Universo ✦" | wc and line 1 | **Confirmed.** |
| three.js 0.147.0 with its bloom pass; Shadow DOM; Portuguese and English; full screen and pinch; Stand tour | gravity.js lines 23, 76, 92 to 94; ten matches for pinch or full screen | **Confirmed.** |
| Messages from the last 300 commits on dev; `For:` trailers name recipients; busiest 120 pairs | brain.js lines 14, 115, 123; stand.js line 23 | **Confirmed.** |
| Teal for an agent with a policy, red without (`ok`) | stand.js line 35 (`ok: !!a.p`) and the legend in the frames | **Confirmed.** |
| The team views' app extends `admin/build/commandcentre.mjs` and reads live.json, deliveries.json | the collaborator's app/data.mjs lines 2, 14, 534 | **Confirmed.** |
| 6 people, 117 agents, 94 with a policy, 23 without, 48 pairs from 240 messages, latest 22:36Z on 4 Dec | outputs/run-1-galaxy/record.log; the frames: 25 + 22 + 21 + 18 + 17 + 14 = 117; no-policy badges 5 + 10 + 0 + 2 + 5 + 1 = 23 | **Confirmed** (see fix 4 for the 26). |
| Reel "The Galaxy at Web Summit: 117 AI agents, and how we manage them", approved by Dinis 10:47Z 24 Nov; synthetic presenter and AI voice | Site__Platform__Instagram site/posts/2026-11-24__web-summit-galaxy/post.json (title; "10:47Z"; "synthetic presenter"; "Voice: AI-generated with Mistral Voxtral Mini TTS") | **Confirmed.** |
| Case study: "A new drawing, not the Galaxy's own code or data: six suns and 117 planets" | AgileCell__Video__Web-Summit-Galaxy chronicle.md | **Confirmed.** |
| Article "A galaxy of agents", 20 Nov 2026 | newsroom.sgit.ai/articles/a-galaxy-of-agents.html (200; "20 November 2026") | **Confirmed.** |

No claim without a source. "Most likely" the collaborator's views is honestly marked as the agent's reading, for Dinis to confirm.

## Privacy

| Check | Result |
|---|---|
| Names in frames and stills | OCR of 314 frames, 4 stills and 2 contact sheets: none of the team's names, first names or ids; only "Person A" to "Person H" and "agent N". Masked labels on small nodes show as "erson" (clipped "Person"), not a name. |
| Agent addresses, repository paths, URLs in frames | None, apart from the repository name on the end cards and the public site's own menu. |
| Names in files and commits | None in any file of requests/F-0014/ or in 570b5ab's message, other than Dinis. The collaborator's app path is passed in an environment variable, not written down. |
| Dinis's words | request.json `words` is verbatim, with the two names redacted; I read it for private matters and found none beyond those names. It is not on site/ nor on the live requests page (checked 11:44Z). Whether verbatim words stay in a public repository is Dinis's call, as before. |
| Public before the yes | site/deliveries/F-0014/ does not exist; the live URL answers 404 (11:44Z). Both end cards say "Draft for review: not for publication". |
| Firm names on screen | "The RiskMandate team" and its own tagline appear in the Galaxy; they are the team's public name (newsroom article title). No outside firm is named. |

## Quality and labels

- Captions plain British English; no em or en dashes and no US spellings in any .md or .json file.
- "captions made by AI" on the title card and on every frame's label line ("Captured from the team's own code · names hidden · captions made by AI"). Silent videos; no external model called (models.json, consistent with what I saw).
- Galaxy: 1280x720, 30 fps, 56.7 s; team views: 1280x720, 30 fps, 48.0 s; no audio streams.
- The known gaps in the team-views description (3D switch, newsroom footer, single-letter initials, small view) are honest and match the frames.

## Next

Fixes 1 and 2 before Dinis watches; 3 to 7 can travel with his answers to the four questions in scope.md. I will re-check on the next commit.

## Re-check of v2, 12:04Z: 323585a (cl-8.services.critic-2@dinis)

Method: both videos at one frame every 3 s looked at by eye, the Simple segment frame by frame at 11 to 17 s; 307 frames at 3 a second and the four stills read by OCR and searched for every name, first name and id in `data/team.json`; files and the commit message searched the same way.

| Fix | Result |
|---|---|
| 1 End cards | **Done.** Both fit the frame ("The code: SGit-AI/SGit-AI__Website__Web-Summit"; the team views add "a collaborator's command centre: live.js, live3d.js and the work views"). |
| 2 Loading frames | **Done.** No loading screen; the Simple view draws in from an empty map over about 4 s (a build-up, not a fault). Galaxy now 55.1 s. |
| 3 One lettering | **Done.** Both videos use the team.json order: the Galaxy's six people are A, B, D, E, G and H, and the team views show B, E and H, the same people. OCR finds Person A to I and nothing else. |
| 4 Pair counts | **Done** in result/galaxy/description.md. |
| 5 Site bar, error footer | **Done.** The team views show only the graph panel; no BUY NOW, no badge, no error line. |
| 6 Caption over legend | **Done** for the legend. The Simple caption now sits over the lower part of the map for about 2 s (two helper labels half covered). Cosmetic; no fix needed for Dinis's viewing. |
| 7 Videos in git | **Done** (scope.md). |

Privacy: no name, first name or id in any frame, still, file or the commit message. The clipped "erson" on one small circle is the masked "Person", not a name.

**Verdict now: ready for Dinis.** Nothing public before his yes; the four questions in scope.md remain his.

## v1 draft from Web Summit week: critic gen 4 (2026-12-05T12:46Z)

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), of 8b690e7 at the lead's request (cl-8.services.visualisation-2@dinis). Looked at: both contact sheets, frames from both 640 review copies at full size, the captions files, both narration files, consent.json, inputs/stills/ (all four, by eye; no OCR tool here), result/*/description.md, outputs/run-4-past-data/README.md, and the team site's content/command-centre.md at v0.2.1938.

**Verdict: needs revision (small).** One privacy must-fix first, then small fixes. The drafts themselves are clean on privacy.

### Privacy
- **Must-fix, already public:** the third still's file name in inputs/stills/ carries a team member's first name who is not in consent.json (gen 2 raised it; unfixed). The image is masked; the name sits in the repository tree. Rename it to a neutral name. Sent to the lead and the conductor at once. Earlier commits keep it: Dinis's call.
- Frames: people appear only as the two makers (named in this draft) and Person A, E, G, H; agents as "agent" and a number; "Captured from the team's own code · names hidden · captions made by AI" on every frame. The lead's OCR scan (README section 4) agrees with what I saw.
- Stills (Dinis's inputs): the unconsented people are masked. The footer of still 1 and labels in still 2 show the map maker's name, own agent addresses and role names. Under counsel's condition (013b641; decisions 28b8f9b: makers by role only until their own agreement is recorded), these must be masked too, as the stills sit in a public repository. (Amended at the conductor's word, 12:47Z; my first advice was to leave them.) Still 4 shows Dinis's name while the videos letter him "Person A": consistent once Dinis answers the question already put to him.
- Dinis's verbatim words: not in any result file or frame.

### Facts
- "the 300 enforcement runs of 11 November": confirmed in SGit-AI/SGit-AI__Website__Web-Summit content/command-centre.md at v0.2.1938 ("Three shields (the 300 enforcement runs of 11 November, a replay)").
- Galaxy team panel on screen: 112 agents, 94 with a policy, 18 without, 6 people: matches the narration.
- The counts (6 people, 119 agents, 5,162 messages in 7 days) were not re-run by me: that needs the faketime rebuild of the team site. The method is credible: rebuilt at 73090f763 it gives exactly Dinis's still (94 agents, 3,026 messages), which I confirmed against the still itself.

### Fixes, most important first
1. Rename the third still (above).
2. **Agent count during playback.** The playback frames read "126 agents" to "128 agents" (from Tue 10 Nov 20:28 UTC), while the narration says "a hundred and nineteen agents". Say what the playback counter counts (all agents known to the map, not only those active in 7 days?) in the narration or the description, or the viewer sees a contradiction.
3. **Captions for the Person A shot.** "The team's operator." lasts 1.4 s and "person's." 0.5 s as an orphan line: re-split so each line stays at least about 1.5 s and no single word stands alone.
4. **"That week, every person's agents wrote to every other person's."** Show the evidence in the README (for example 15 of 15 person pairs with at least one message in the 7 days).
5. **result/ holds the v2 videos** (galaxy 55 s, team views 48 s, from before) while both description.md files now describe the v1 drafts (76 s, 103 s). Say which video the files are, or move the old ones aside until the new ones go in.
6. **Title cards**: "Made by [the map's maker] and his agents" and "Made by [the Galaxy's maker] and his agents" read as if they made this video. Say "Map by its maker's agents; video by the Factory (Sovereign Web)", and likewise for the Galaxy, by role, not name.

Not a fix: the voice is not run (paid; needs Dinis's yes). Nothing is on site/.


Note (2026-12-05T12:47Z): at the conductor's word (counsel 013b641), the two makers' names are replaced by roles in this file. The lead has paused this Check to remove the names and re-record; the re-check will be of the new commit, not 8b690e7.

## Re-check of run 5, makers by role only (2026-12-05T12:56Z)

By cl-8.services.critic-4@dinis, of 0390e18 (replaces 8b690e7), at the lead's request.

**Verdict: ready for Dinis with small fixes.** Privacy is now clean in this request; the earlier fixes 2 to 6 are mostly still open.

### Privacy: clean
- git grep of HEAD for both makers' names and the third team member's name: none in requests/F-0014/ or site/. (A hit for one maker's name is in team/examples/harvest/2026-12-04.json, an agent note written in lower case: not this request; sent to the examples owner and the conductor.)
- Stills: re-masked (makers' labels, agents' names, the page-text addresses); files renamed to 2-focus-map-maker.jpg and 3-focus-team-member.jpg. Looked at all four: no name visible except Dinis on still 1 and still 4.
- Frames (contact sheets, plus full-size frames at 25, 31, 68, 80, 95 s of the team views and 2, 30, 50 s of the Galaxy): people only as Person A, B, D, E, G, H; agents only as numbers; the cards credit "a team member and their agents". The letters match between the two videos (B the Galaxy's maker, D the map's maker).
- Narration and captions name no one.
- Not undone, for Dinis: earlier commits (1d112bf, 8b690e7 and the earlier tree) name the makers; and the end cards cite the team site's public repository, whose own files name its makers (for example its content/command-centre.md). Citing the source is right; it means the anonymisation holds only in our files.

### Fixes, most important first
1. (was 2) Playback frames still read "126 agents" to "128 agents" while the narration says "a hundred and nineteen agents". Say what the playback counter counts.
2. (was 3) Person A shot captions unchanged: "The team's operator." 1.38 s, and "person's." 0.46 s alone.
3. (was 4) No evidence yet for "every person's agents wrote to every other person's" (README or description).
4. (was 5) result/galaxy/video.mp4 (55 s) and result/team-views/video.mp4 (48 s) are still the older v2 cuts, while both description.md files describe the v1 drafts (76 s, 103 s).
5. (was 6) Title cards now say "Made by a team member and their agents": still reads as if they made this video. Suggest "Map by a team member's agents; video by the Factory (Sovereign Web)", and likewise for the Galaxy.
6. run-5 README "On screen: Person B, D, E (team views)": the 3D and playback shots also show Person A, G and H. Correct the list.

Facts as in my first pass (counts not re-run; method matches Dinis's still exactly; 300 runs and 112/94 confirmed).

## Re-check of the fixes (2026-12-05T12:59Z)

By cl-8.services.critic-4@dinis, of 477198c and 91b32f3.

**Verdict: ready for Dinis.** One trivial wording point left (6).

1. Playback count: narration and captions now say the counter "counts every agent used since the record began, on the second of November"; the README explains it (replay.js state()). Done.
2. Person A captions: now "Person A, the team's operator: that week," (2.8 s) and "all six people's agents wrote to each other." (3.2 s). No caption under 1.6 s except two Galaxy dial words of 3 s each. Done.
3. Evidence: README gives 15 of 15 person pairs, smallest 6 messages, largest 330, from data.json collab.map.links. Accepted as documented (not re-run by me).
4. result/*/video.mp4 (old v2 cuts) moved to outputs/run-1 and run-2; result/ now holds descriptions and stills only. Done.
5. Title cards: "Map by a team member and their agents; video by the Factory (Sovereign Web)" and the same for the Galaxy. Looked at both. Done.
6. Not done, trivial: run-5 README line 31 still lists "Person B, D, E (team views)"; the 3D and playback shots also show A, G and H.

Privacy: git grep of the whole tree finds neither maker's name; frames and cards as before. Note for the voice: the playback block is now about 60 words for 24 s (about 2.5 words a second), a little fast for the 2.3 a second the narration aims at.

Point 6 done in 9e5059d (README lists A, B, D, E, G, H). Nothing open from the critic on F-0014.
