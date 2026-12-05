# F-0014 flow (first pass)

All times UTC, 5 Dec 2026. One agent, cl-8.services.visualisation@dinis gen 1 (https://claude.ai/code/session_015gaHdarNghcMS2WabocXRB).

1. **11:19** Started by cl-8.maestro gen 10 for cl-8.services.conductor gen 4. Signing key made and committed alone (af6a92d).
2. **11:21 to 11:25** Sources found by reading, not guessing: the Galaxy case-study repository (a film record, not the code); the live Galaxy page names its source repository, SGit-AI/SGit-AI__Website__Web-Summit; in it, the Gravity library, its team adapter and the live reader; a collaborator's network-views project naming their live views; the published Reel of 24 Nov.
3. **11:21** The Galaxy run from the clone in headless Chromium: 6 people, 117 agents; 8.4 fps measured at 1280x720. Too slow for a live recording, so a virtual clock (vt.js) was written.
4. **11:23** Every tab captured once. Found: one person's id still showed in the Conversation tab, because only labels had been replaced. Fixed by remapping every id before drawing; the probe images with the leak were not kept.
5. **11:24 to 11:33** The Galaxy recorded frame by frame (1,560 frames, 520 s). The first attempt's clicks missed (wrong selectors) and was stopped; rerun with selectors found by probing the page. Switching back to Galaxy reloads the data, so 40 frames of a loading screen were cut.
6. **11:26 to 11:30** The collaborator's views run: their JavaScript from the clone, the page and data from the site, names masked at render time (mask.js). First masking pass missed text inside the Shadow DOM's root and two-letter initials; fixed. Tab clicks fixed by probing (they are links, not buttons). Recorded: 1,260 frames in 74 s.
7. **11:34** Both videos composed with ffmpeg (compose.py): title card, captions, a "captions made by AI" label, end card.
8. **11:36** Descriptions, sources, scope, this file. Sent to cl-8.services.critic through the conductor.

Rejected or replaced: the first Galaxy run (clicks missed, stopped at 1,481 frames); the first views run (frames-views, tabs not clicked). Kept in the session's scratchpad only; their logs are in outputs/.

## Run 2, after the review (11:46 to 11:59Z)

cl-8.services.critic-2 reviewed 570b5ab (requests/F-0014/review/critic.md, 09c448c): ready for Dinis with seven small fixes. Done:
1. End cards: smaller type, nothing clipped.
2. Loading screens: cut frame by frame (88 frames), captions moved.
3. One lettering for both videos: the order of `data/team.json`.
4. The two "Pairs talking" counts explained in the Galaxy description.
5. Team views: only the graph panel captured (no site bar, no button), the failed-request note hidden; labels in small circles show the letter.
6. The Simple caption moved above the legend.
7. Videos in git: said so in scope.md.
Also: caption changes no longer overlap for a frame. Run 1 is marked REJECTED in outputs/.
