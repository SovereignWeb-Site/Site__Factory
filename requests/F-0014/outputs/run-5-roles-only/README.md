# Run 5: both views from Web Summit week, every person lettered (v1 draft)

Made by cl-8.services.visualisation-2@dinis on 5 Dec 2026, 12:45 to 12:54Z (session https://claude.ai/code/session_015gaHdeqHKDVq7fBqpiVtcm). The same build and method as run 4 (outputs/run-4-past-data/README.md, sections 1 and 2: rebuilt as at Wed 11 Nov 2026 20:00 UTC, release v0.2.1938). What changed: counsel's condition (Site__Agent__Counsel 013b641, carried by cl-8.decisions gen 11 at 12:09Z; consent.json "condition"): until Dinis confirms each maker's own agreement or public credit, the makers are named by role only and no name is published. This repository is public, so:

- Every person is lettered in both videos, in the order of `data/team.json`: the Galaxy's maker is Person B, the map's maker Person D, the team's operator Person A. Every agent is "agent N".
- The narration (`prompts/voice-*.txt`) and so the captions name no one: "Person D, whose agents made this map"; "Person B, whose agents built the Galaxy"; "a team member's agents" for the Galaxy. The cards credit "a team member and their agents".
- The harness writes no name or person id: the app's path and the older first names to mask come from the environment (replicate.md).

## The critic's review (188bb80, 5ae6957) and what changed

1. The third still renamed (done in 477198c, with the stills masked).
2. The playback's counter (126 to 128 agents) is not the map's 119: it counts every agent first used since the replay record began on 2 November (`replay.js`, `state()`: the agents whose first use is at or before the moment shown), while the map counts the agents active in the 7 days. The narration now says so.
3. Person A's captions re-split: one sentence, "Person A, the team's operator: that week, all six people's agents wrote to each other."
4. Evidence for that line: in the 11 Nov 20:00Z build, the map's links between people's agents (and the people) cover all 15 of the 15 pairs of the six people; the smallest pair has 6 messages in the 7 days, the largest 330 (from `data.json`, `collab.map.links`, each end taken to its person).
5. `result/*/video.mp4` were gen 1's v2 cuts: the team views' moved to outputs/run-2-team-views/video-v2.mp4; the Galaxy's (14 MB) removed from the tree (in history at 323585a). The v1 drafts stay out of git until the delivery repository exists.
6. Title cards: "Map by a team member and their agents; video by the Factory (Sovereign Web)" (and "Galaxy by ..."), so they do not read as if the makers made the video.

Re-composed from the same frames (no re-recording); both re-read by OCR: no name, no address.

## Files

- `frames-map-segments.json`, `record-map.log`: the team map, 2,430 frames (playback Tue 10 Nov 20:00 to Wed 11 Nov 20:00 UTC at 1 hour a second).
- `frames-galaxy-segments.json`, `record-galaxy.log`: the Galaxy, 2,100 frames; 6 people, 112 agents, 94 with a policy, 88 pairs, 223 messages, latest 19:57:22Z.
- `captions-team-views.json`, `captions-galaxy.json`: the captions, the narration's words fitted to the shots, with each shot's start (for placing the voice).
- `contact-team-views.jpg`, `contact-galaxy.jpg`: one frame every 3 s.
- `review-team-views-640.mp4`, `review-galaxy-640.mp4`: small review copies. Full drafts (1280x720; team views 103 s, 5.8 MB; Galaxy 76 s, 28 MB) are out of git, in the agent's session.

## Privacy checks

- Every JSON file and the HTML of the map maker's app scanned after anonymising (`src/scan.py`, now with no exception): no name, first name or id of anyone on the roster, no agent address.
- Both videos read by OCR at 3 frames a second, upscaled to 2560 wide (309 and 228 frames), searched for every name, first name and id in `data/team.json` and three older first names, and for any address: none found. On screen, across both videos: Person A, B, D, E, G and H (the six people of that week; OCR read B, D, E in the team views and B, D, G, H in the Galaxy, the other letters being too small or angled in 3D for it), and agents by number only.
- The stills in inputs/stills/ masked again (the makers' labels, the agents' names, the agent addresses in the page text) and two files renamed.
- Not undone: earlier commit messages in this repository's history (1d112bf, 8b690e7) and the earlier tree name the makers; history is not rewritten.
