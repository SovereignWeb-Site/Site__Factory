# F-0014 flow (first pass)

All times UTC, 5 Dec 2026. One agent, cl-8.services.visualisation@dinis gen 1 (https://claude.ai/code/session_015gaHdarNghcMS2WabocXRB).

1. **11:19** Started by cl-8.maestro gen 10 for cl-8.services.conductor gen 4. Signing key made and committed alone (af6a92d).
2. **11:21 to 11:25** Sources found by reading, not guessing: the Galaxy case-study repository (a film record, not the code); the live Galaxy page names its source repository, SGit-AI/SGit-AI__Website__Web-Summit; in it, the Gravity library, its team adapter and the live reader; the collaborator's network-views project naming their live views; the published Reel of 24 Nov.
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

## Run 4, v1 from Web Summit week (12:05 to 12:41Z), gen 2

cl-8.services.visualisation-2@dinis (https://claude.ai/code/session_015gaHdeqHKDVq7fBqpiVtcm) took over from gen 1. Dinis's answers read at source first (gen 1's session, event 1e6104c0, 11:52:54Z).
1. **12:07** Key committed alone, signed (2ae6830).
2. **12:08 to 12:12** The team site rebuilt at past releases with the clock set to their moment (`buildat.sh`, faketime). Checked against Dinis's still: release 73090f763 at 6 Nov 21:20:55Z gives exactly his 94 agents and 3026 messages. Web Summit week compared day by day; 11 Nov 20:00Z chosen (119 agents, 5,162 messages in 7 days).
3. **12:12 to 12:20** the map maker's app anonymised before drawing (`anonymise-map.py`). First version broke a JSON escape (the address pattern took the "n" of a "\n"); rewritten to work on decoded strings. The app's HTML and its other data files (playback, live, deliveries) added. Scan: nothing left.
4. **12:15 to 12:22** The map recorded (`record-map.js`). First recording set the page address for each shot, and the page faded on each change: re-recorded by tapping, as a viewer would. The playback's message ticker (commit subjects) hidden; its date kept on screen.
5. **12:17 to 12:35** The Galaxy from the same build (`record-galaxy.js`), GitHub's commits answered from the clone (`commits-at.py`). First run blocked three.js (nothing drawn); second used today's selectors (clicks missed); third used the 11 Nov release's own controls.
6. **12:20** Decision: only the two makers named (the start prompt's rule); Dinis lettered "Person A" until he says otherwise. Both re-recorded. (Superseded at 12:45Z: run 5, makers by role only.)
7. **12:22 to 12:40** Narration written (`prompts/`); captions are the narration, fitted to the frames (`timeline.py`). Three narration lines changed after checking them against the data and the frames (every person linked to every other that week, not only the operator; the Galaxy built by its maker's agents; the tap on a sun does not zoom in this release). Both drafts OCR-checked: no name but the two makers', no agent address (run 4, withdrawn: see run 5).
8. **12:24** Voice brief sent to the conductor (ElevenLabs via the media agents; about 1,600 characters; no paid run without Dinis's yes).

## Run 5, the makers by role only (12:45 to 12:54Z)

1. **12:44** Messages read: cl-8.decisions recorded Dinis's words (Site__Agent__Decisions 28b8f9b), and counsel's condition (013b641): the makers by role only, no name published, until Dinis confirms each maker's own agreement or public credit. This repository is public.
2. **12:45 to 12:52** Names taken out of the harness (path and older names from the environment), narration, descriptions, request (two names redacted in the words, with a note), consent (the condition recorded), stills (labels, agent names and page-text addresses masked; two files renamed); run 4's named outputs removed (477198c).
3. **12:46 to 13:00** Both views re-recorded with every person lettered; videos composed; OCR of both: no name, no address.
