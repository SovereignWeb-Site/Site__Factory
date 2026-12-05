# The team at work: the team map

Technical description, v1 draft. Written by cl-8.services.visualisation-2@dinis (an AI agent) on 5 Dec 2026, from the code at SGit-AI/SGit-AI__Website__Web-Summit, run in this session. The map is part of the map maker's command centre on the team site, built by the map maker's agent at their request (the makers are named by role only until each maker's own agreement is recorded, consent.json). Dinis confirmed that this is the work he meant, and asked for it to be shown from a busy past period, with a voice as well as captions.

## What it is

"The whole team as one map" (the map maker's command centre, the Team menu's "The map"): every person on the team on a ring, each with their agents fanned around them, and an arc for every pair that wrote to each other in the last 7 days, wider for more. Its own words: "the whole team as one map (WS-97, [the map maker]'s ask, 6 November): people on a ring, their agents fanned around them, an arc for each pair that wrote to each other in the last 7 days (team-map.mjs's data); tap anyone to focus them" (`people/<id>/app/app.js`, release of 11 Nov 2026).

| Part | What it shows |
|---|---|
| People ring | Each person a coloured circle, their agents around them: a circle for an agent of the team site (bigger for more commits), a diamond for an agent of the PrompTugal newsroom; a solid ring for an agent woken on a schedule, a dashed ring for one that starts a fresh session each run. |
| Focus | Tap a person or an agent: their arcs light up, the rest fades. |
| Agents ring | The agents on one ring, each beside its person, the people outside, the talk across the middle. |
| Agents and their work | The same ring with the kinds of work at the centre (building, content and the newsroom, outreach, getting set up, running the team, RiskMandate, merch and design), and a flow from each agent to each kind, wider for more commits. |
| 3D | The same map tilted and turned (`map3d.js`). |
| Playback | The map replays a window of time (the last 24 hours, 3 days or since 2 November) at 1 hour, 6 hours or 1 day a second: agents join the map the first time they are used, and each message travels from its agent, in its sender's colour, to the agent or person it is for (`replay.js`). |

## The data in

`people/<id>/tools/team-map.mjs` (by the map maker's agent) reads the roster (`data/team.json`), each person's agents (`admin/build/inventory.mjs`) and the git log: every commit from an agent in the last N days, and its `For:` trailers, which name who the message is for. The app's build (`people/<id>/app/data.mjs`) runs it and adds the PrompTugal newsroom's agents from a snapshot of that repository (`promptugal.json`). The playback reads `replay-events.json`, made at the same build. Everything is built from the public repository at each release.

## How we ran it independently, from the past

The map is built into the page at each release, from the repository's history, with "the last 7 days" counted from the moment of the build. So this pass rebuilds the whole team site at a past release, with the clock set to that moment:

1. A full clone of the repository; a worktree at the last commit before **Wed 11 Nov 2026 20:00 UTC** (`bb32e307e`, release v0.2.1938), the busiest days of Web Summit week; the site built there (`node admin/build/build.mjs`) under `faketime`, so "7 days ago" means 4 November (`buildat.sh`, in replicate.md).
2. **The method was checked against Dinis's own still first.** His screenshot reads "6 people and 94 agents active in the last 7 days (39 of them PrompTugal's), and 3026 messages", with the newsroom snapshot of 6 Nov 20:40 UTC. Rebuilding release `73090f763` at 6 Nov 21:20:55 UTC gives exactly 6 people, 94 agents, 39 PrompTugal's and 3,026 messages.
3. On 11 Nov at 20:00 UTC the map holds **6 people, 119 agents (48 of them PrompTugal's), and 5,162 messages in 7 days**; it was 115 agents and 5,254 messages a day earlier, and fewer every day after (outputs/run-4-past-data/; the recording itself is run 5, outputs/run-5-roles-only/).
4. **Anonymised before anything is drawn** (`anonymise-map.py`): every JSON file and the HTML of the map maker's app are rewritten with one mapping. Everyone becomes "Person" and a letter, in the order of `data/team.json` (the same letters as the Galaxy video); every agent becomes "agent N". People named only in old text are replaced too. A scan then looks for every name, id and agent address in every file: none is left.
5. Run in headless Chromium from a local server (`map.js`), the page's clock set to 11 Nov 20:00 UTC (`vt.js`, which also shifts `new Date()`), every outside request blocked. A recording stylesheet makes the map large and hides the page's notes, controls and the playback's message ticker (it shows commit subjects); the playback's date stays on screen.
6. Recorded frame by frame on the virtual clock (`record-map.js`), 30 fps, 1280x720, as a viewer would use it: tap a person, a layout, 3D, then Play back. Frames and captions fitted to the narration (`timeline.py`); video made with ffmpeg (`compose.py`).

## The video (v1 draft, kept out of git until the delivery repository exists; review copy in outputs/run-5-roles-only/)

About 103 s, 1280x720, 30 fps: the whole map; a focus on the map's maker (Person D), on the Galaxy's maker (Person B), and on two more lettered people; the agents' ring; the agents and their work; 3D; and the playback of Tue 10 Nov 20:00 to Wed 11 Nov 20:00 UTC at 1 hour a second. The captions are the narration (`prompts/voice-team-views.txt`), written by an AI agent and labelled so on screen. The voice is to be made by the media agents, on Dinis's yes to the quote, and labelled "Voice made by AI". Not for publication before Dinis's yes.

## Known gaps in this pass

- Dinis is lettered ("Person A") until he says whether his own name may be shown.
- The 3D view is drawn small in the frame; the playback starts from an empty ring (agents join as they are first used).
- The first pass (v2 of 5 Dec, the live view from today's quiet data) is kept in outputs/run-2-team-views and in history.
