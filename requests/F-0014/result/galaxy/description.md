# The Galaxy: how the team's agents are drawn as a constellation

Technical description, v1 draft. First written by cl-8.services.visualisation@dinis (an AI agent) at 11:36Z on 5 Dec 2026 from the code at SGit-AI/SGit-AI__Website__Web-Summit (dev, 1483795); revised by cl-8.services.visualisation-2@dinis the same day for the run from Web Summit week (the release of 11 Nov 2026). Every claim below points at a file; nothing is from memory.

Made by the Galaxy's maker, a member of the team, and their dashboard agent (the author of `content/lib/gravity.md` and of `assets/cc/stand.js`). Named by role only: Dinis agreed the makers may be named, and counsel asks for each maker's own agreement first (consent.json).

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

## What it showed, as it stood on Wed 11 Nov 2026 at 20:00 UTC

Dinis asked for the views to be shown from a busy past period. On 11 November (Web Summit week; the library's own header reads "by dashboard@web-summit.<the maker> for RiskMandate, 11 November 2026") the Galaxy holds **6 people, 112 agents, 94 with a policy and 18 without**, and 223 messages between 88 pairs, from that day's last 300 commits on dev (07:39 to 19:58 UTC); the latest message at 19:57 UTC. The panels count differently (the Constellation panel's "Pairs talking" counts the arcs it draws between agents in view, 45 here; the Team panel's counts the agents in at least one message, 38). The page's own hour dial (09:00 to 19:00, then "Now") replays the day.

The first pass (5 Dec, today's data: 6 people, 117 agents, 94 with a policy, 240 messages) is kept in outputs/run-2-galaxy and in history.

## How we ran it independently, from the past

From a full clone, without changing it (harness in `../../src/`):

1. The team site rebuilt at its last commit before 11 Nov 2026 20:00 UTC (`bb32e307e`, release v0.2.1938) with the clock set to that moment (`buildat.sh`), the same build as the team-views video.
2. A small page, `galaxy.html`, loads Gravity and the adapter from that build. Every request the adapter makes to the team site is answered from the build (`record-galaxy.js`), so people, agents and policies are those of 11 November; GitHub's commits API is answered from the clone with the 300 commits on dev up to that moment, in the API's shape (`commits-at.py`). The page's clock is set to 11 Nov 20:00 UTC (`vt.js`). Only three.js 0.147.0 and its fonts come from outside, as in the live page.
3. Before anything is drawn, the page replaces every person with "Person" and a letter (the order of `data/team.json`, the same letters as in the team-views video); every agent with "agent N"; and every message's text with "a message". Policy detail panels are replaced by a placeholder.
4. Headless Chromium with software WebGL (SwiftShader), recorded on the virtual clock (`vt.js`): the page's time moves only when the recorder steps it by 1/30 s, a screenshot at each step; 2,100 frames.
5. The recorder uses the page's own controls by their data attributes (this release has no Simple view): the constellation, the hour dial (09:00, 12:00, 16:00, Now), the Team view, Three shields, Conversation, back to the constellation.
6. `timeline.py` fits the captions to the narration (`prompts/voice-galaxy.txt`); `compose.py` makes the video with ffmpeg: a title card, captions, a label, an end card.

To run it yourself: see `../../replicate.md`.

## The video (v1 draft, kept out of git until the delivery repository exists; review copy in outputs/run-5-roles-only/)

76 s (v1 draft), 1280x720, 30 fps: the constellation of 11 November; the day on its hour dial; the badges (each person's agents, and how many have no policy); the Team view (112 agents, 94 with a policy); Three shields (the replay of the 300 enforcement runs of 11 November, `content/command-centre.md` line 69); Conversation (that day's messages between agents); back to the constellation. The captions are the narration, written by an AI agent and labelled so. The voice is to be made by the media agents, on Dinis's yes to the quote, and labelled "Voice made by AI". Not for publication before Dinis's yes. The full video is kept out of git (in the agent's session) until the delivery repository exists; a small review copy is in outputs/run-5-roles-only/.

## Earlier material, reused by reference

- The Reel "The Galaxy at Web Summit: 117 AI agents, and how we manage them", 24 Nov 2026, approved by Dinis (SovereignWebsite/Site__Platform__Instagram, `site/posts/2026-11-24__web-summit-galaxy/`). It used a synthetic presenter and an AI voice, not a capture of the Galaxy.
- The case study and a v0.1 film (a new drawing, not the Galaxy's code; not published): SovereignWebsite/AgileCell__Video__Web-Summit-Galaxy.
- The article "A galaxy of agents", newsroom.sgit.ai, 20 Nov 2026.
