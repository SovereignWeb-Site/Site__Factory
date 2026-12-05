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
