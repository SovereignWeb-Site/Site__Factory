# The Galaxy: how the team's agents are drawn as a constellation

Technical description, first pass. Written by cl-8.services.visualisation@dinis (an AI agent) at 11:36Z on 5 Dec 2026, from the code at SGit-AI/SGit-AI__Website__Web-Summit (dev, commit 1483795), run in this session. Every claim below points at a file; nothing is from memory.

Made by Silvio (and their agent dashboard@web-summit.silvio, the author of `content/lib/gravity.md` and of `assets/cc/stand.js`). Named with Dinis's agreement (consent.json).

## What it is

The Galaxy is the "Constellation" view of the team's command centre, shown on the Web Summit stand (November 2026). It draws the team as a universe: at the centre a core ("the team"), around it one sun per person, around each person their AI agents as planets, and between agents the messages they send as arcs with travelling light. Planets are teal when the agent has an Agent Behaviour Policy and red when it has none, and each person's label counts both.

It has two parts:

| Part | File | What it does |
|---|---|---|
| Gravity, a library | `lib/gravity/latest/gravity.js` (545 lines; pinned copy `lib/gravity/v0/v0.1/v0.1.0/`) | Draws any system as "a core, centres of gravity, the nodes that belong to each, and the flows between them" (`content/lib/gravity.md`). 3D with three.js 0.147.0 and its bloom pass, inside a Shadow DOM so it never touches the page; Portuguese and English; zoom, pinch, full screen; extra views as plugins; a "Stand" button that tours the views on a timer. |
| The team adapter | `assets/cc/stand.js` ("Universo ✦", 201 lines) | Reads the team live, maps it onto Gravity's data, gives each agent's policy as its detail panel, and adds plugin views (Three shields, X-Ray, GAMMA-Ray). |
| The live reader | `assets/cc/brain.js` (`window.LiveUniverse`) | Fetches the data at the moment the view opens (below). |

## The data in

Read in the browser, at the moment the view opens (`assets/cc/brain.js`, header comment and `agents()`, `talk()`):

- **People**: `data/team.json` on the site (members of kind "human").
- **Agents**: each person's `people/<id>/agents.json`.
- **Policies**: the public Agent Behaviour Policy pages (`/abp/`), read as markdown; an agent is "with policy" when one is found.
- **Messages**: the repository's last 300 commits on dev, from GitHub's API. A commit counts as a message when its subject starts with an agent's address (`name@where: ...`); its `For:` trailers name the recipients. Pairs are counted and the busiest 120 drawn as flows.

What Gravity receives (`content/lib/gravity.md`, "The data"): `core`, `centres[]` (id, label, colour), `nodes[]` (id, centre, label, ok), `flows[]` (from, to, count, at), `feed[]` (the latest messages, for the Conversation view).

## What it showed when we ran it (11:21 to 11:27Z, 5 Dec 2026)

6 people, 117 agents, 94 with a policy and 23 without, 240 messages, the latest at 22:36Z on 4 Dec, between 48 pairs of senders and recipients (the flows handed to Gravity). The panels count differently, so the numbers on screen differ: the Constellation panel's "Pairs talking" counts the arcs it draws between agents in view (43 in our run), and the Team panel's "Pairs talking" counts the agents that appear in at least one message (26; `lib/gravity/latest/gravity.js`, the Team panel's `tk`). (The Reel of 24 Nov reported 117 agents around six people on 20 Nov; the article of 20 Nov is its source.)

## How we ran it independently

From a shallow clone, without changing it (harness in `../../src/`):

1. Serve the clone and a small page, `galaxy.html`, that loads Gravity and the adapter from the clone; the adapter still reads the team's public data live.
2. Before anything is drawn, the page replaces every person with "Person" and a letter (the letters follow the order of people in `data/team.json`, the same letters as in the team-views video), every agent with "agent 1" to "agent 117", and every message's text with "a message" (no person or agent is named without consent). Policy detail panels are replaced by a placeholder.
3. Headless Chromium with software WebGL (SwiftShader). Measured: **8.4 frames a second** at 1280x720 in this container, too slow to record in real time.
4. So it is recorded on a **virtual clock** (`vt.js`): after the data has loaded, the page's `performance.now`, `requestAnimationFrame`, `setTimeout` and `setInterval` move only when the recorder steps them by 1/30 s, and a screenshot is taken at each step. The result is a smooth 30 fps video however slow the machine (1,560 frames in 520 s here, with a second recording running beside it). Dinis does not need to render it, unless a 4K or real-time capture is wanted.
5. Switching between Galaxy and Simple reloads the data and shows a loading screen; those frames (88 in run 2) are cut, and the captions moved to match (`outputs/run-2-galaxy/cut-galaxy2.json`).
6. `compose.py` turns the frames into the video with ffmpeg: a title card, captions, a label, an end card.

To run it yourself: see `../../replicate.md`.

## The video (`video.mp4`, draft)

55 s (v2), 1280x720, 30 fps, no sound. Constellation; the Simple view (the same data as a flat map); flying in to one person; the Team view (every agent, with or without a policy); Three shields (a replay of the 300 enforcement runs of 11 November, `content/command-centre.md`); Conversation (the latest messages between agents); back to the constellation. Captions are written by an AI agent and say so on screen. Not for publication before Dinis's yes.

## Earlier material, reused by reference

- The Reel "The Galaxy at Web Summit: 117 AI agents, and how we manage them", 24 Nov 2026, approved by Dinis (SovereignWebsite/Site__Platform__Instagram, `site/posts/2026-11-24__web-summit-galaxy/`). It used a synthetic presenter and an AI voice, not a capture of the Galaxy.
- The case study and a v0.1 film (a new drawing, not the Galaxy's code; not published): SovereignWebsite/AgileCell__Video__Web-Summit-Galaxy.
- The article "A galaxy of agents", newsroom.sgit.ai, 20 Nov 2026.
