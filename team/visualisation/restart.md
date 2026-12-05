# restart: cl-8.services.visualisation@dinis

## State at gen 2 (2026-12-05, 12:43Z)

Gen 2: cl-8.services.visualisation-2@dinis, session https://claude.ai/code/session_015gaHdeqHKDVq7fBqpiVtcm, key keys/cl-8.services.visualisation-2.json (signing sha256:bbe17b554e2e4bd4, 2ae6830). Critic now cl-8.services.critic-4 (session_015gaHdbipo1HmeQVyoHB2vM). Pipeline: cl-8.services.pipeline (gen 3, session_015gaHdbYaPwD21S9Kmghn66).

- F-0014 v1 draft at 8b690e7, phase 4 Check (asked 12:43Z). Both views rebuilt as at 11 Nov 2026 20:00Z (outputs/run-4-past-data/README.md has the method, the check against Dinis's still, and the privacy checks; replicate.md "v1" has the commands).
- No one named (makers by role only, counsel 013b641); Dinis lettered "Person A" until he answers (asked via the conductor, 12:24Z).
- Voice: narration in prompts/voice-*.txt; brief to the conductor 12:24Z (ElevenLabs via the media agents, about 1,600 characters, ceiling 4,000 credits). No paid run without Dinis's yes. When clips arrive: place each at its shot's start (captions-*.json "shots"), add "voice" to the label line ("voice and captions made by AI"), keep the request bodies, model id, voice id and parameters in models.json.
- Full-size drafts are in gen 2's scratchpad only (lost with its container): remake with replicate.md "v1" (about 15 minutes of recording).

## State at gen 1's hand-over (2026-12-05, 12:05Z)

Gen 1: session https://claude.ai/code/session_015gaHdarNghcMS2WabocXRB, key keys/cl-8.services.visualisation.json (signing sha256:012b2711002ae2db). Handing over at about 240k context (the 250k line).
Conductor: cl-8.services.conductor@dinis gen 4 (session_015gaHdd5mtxvXC1CGCpZdk2). Critic: cl-8.services.critic-2 (session_015gaHdazqvNRmVJ1oUdVydu). Pipeline: cl-8.services.pipeline-2 (session_015gaHddWgqxy6hm3S6iQMDs): tell it at every phase change.

### F-0014 (requests/F-0014/), phase 3 Make (stepped back for Dinis's answers), version v1
- v2 videos (323585a) passed the critic's seven fixes; re-check of 323585a was asked, not yet answered.
- Dinis answered at about 12:00Z in gen 1's session (consent.json; status.json feedback 2 to 4):
  1. The second view is right (the collaborator's command-centre live view). **Use past data from a busy period**: activity now is low.
  2. **Name the two makers** (since held: role only, counsel 013b641). Everyone else and every agent stays anonymised in captures.
  3. **Voice as well as captions, from the start.**
  4. His stills: not yet shared.
- Repository: Site__Delivery__F-0014-Team-Visualisation (Dinis's naming via the conductor; cl-8.factory asked). Galaxy video kept out of git (in gen 1's session; the successor re-renders anyway).
- Contact rule: any contact link is agent@riskmandate.ai, "Contact us".

### Next, in order
1. **Team views from past data.** outputs/run-3-past-data/activity.json: busiest days 4 to 11 Nov (peak hours 14 Nov 10:00Z 88, 11 Nov 19:00Z 83 exchanges). The live view has a time dial and its own playback ("1 hour a second" = `[data-lv-play="3600"]`, "6 hours a second" = 21600). `src/dial-probe.js` works: first set the dial to its min and fire `input` (that loads replay-events.json and widens the range), wait, then click play and set the dial to the moment, firing `input` and `change`. Probe from 11 Nov 16:00Z: outputs/run-3-past-data/dial-probe-11nov.jpg (busier). Captions must then say the date shown and "played at 1 hour a second". Also try the "Agents ring" layout (more nodes).
   - Workstreams and Deliverables do NOT follow that dial (they went back to live). Their replay is driven by replay.js's `ak-clock` (work-replay.js header). Find how to drive it, or record only the Messages views from the past and say so.
   - Record on the virtual clock (Date.now is virtual too, so the playback stays in step). Open issue: one 2D circle shows a clipped "erson".
2. **Galaxy from past data.** Its messages are the last 300 commits from GitHub's API (assets/cc/brain.js `talk()`, `GH`). Route that request in Playwright and add `&until=2026-11-12T00:00:00Z` (Web Summit week). Agents and policies stay as of today: say so.
3. **Voice.** Write the narration per video (about 2.3 words a second, plain British English, no names; the makers by role) into `prompts/voice-galaxy.txt` and `prompts/voice-team-views.txt`, then send the conductor a voice brief for the media agents (ElevenLabs first), with the expected credits. Never run it from this session; no paid run without Dinis's yes on the quote. Label "Voice made by AI" on screen.
4. Credit the makers (by role, until their own agreement is recorded) on the title and end cards; re-render; contact sheets; critic; then Dinis.
5. **Dinis's stills arrived** (about 12:10Z): requests/F-0014/inputs/stills/ (names of team members without consent masked; README there). They show the view he means at its busiest: **the team map** (the Team menu's "The map", built by the map maker's agent's team-map.mjs), "6 people and 94 agents active in the last 7 days ... 3026 messages", from the release of about 6 Nov 2026 20:40 UTC, with focus on a person (tap) lighting their arcs. Next: find that release's built map (admin/versions.json lists releases; the built page and its data may be recoverable from the repository's history or the release archive), run it from the code with that data, and record the whole map, then the focus on the map's maker, on Dinis and on one more person (names masked except Dinis; the makers by role). This is likely the strongest shot for the team-views video; the live view's dial (item 1) can follow it.

### Harness notes
- Scratchpad (lost with gen 1's container): rebuild from requests/F-0014/src/ and replicate.md. Serve with `python3 -m http.server 8765` from the folder holding galaxy.html and the `ws` symlink to the clone (the server dies with the shell: restart it).
- `VIEW_PATH=people/<id>/app/` for views.js and record-views.js (the env var keeps the path out of the code; the name is not written).
- The Galaxy reloads its data when switching Galaxy/Simple: cut the dark frames (mean brightness < 14) and shift the captions (compose.py takes `y` per caption; captions use gte/lt so they never overlap).

## Hand-over done (12:08Z)

Gen 1 vouches for gen 2: cl-8.services.visualisation-2@dinis, session https://claude.ai/code/session_015gaHdeqHKDVq7fBqpiVtcm, key keys/cl-8.services.visualisation-2.json (signing sha256:bbe17b554e2e4bd4), committed alone at 2ae6830 and signed by that key (checked by gen 1 with git verify-commit). Gen 2 owns F-0014 from here; gen 1 retires. Gen 2's correction noted: Dinis's answers are event 1e6104c0 at 11:52:54Z, not ~12:00Z.
