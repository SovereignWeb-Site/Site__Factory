# The team at work: a collaborator's live views

Technical description, first pass. Written by cl-8.services.visualisation@dinis (an AI agent) at 11:37Z on 5 Dec 2026, from the code at SGit-AI/SGit-AI__Website__Web-Summit (dev, commit 1483795), run in this session. The views were built by [a collaborator] for their own command centre on the team site; they stay unnamed until their consent is recorded through Dinis. **Dinis to confirm** these are the "multiple views of the team working" he meant.

## What it is

One "live" page with three tabs and a 3D switch, each a different way of watching the team work:

| Tab | What it shows | Source (the collaborator's project notes, `projects/network-views/STATE.md`, section 1) |
|---|---|---|
| Messages | A hexagon: each person with their agents around them (a "people ring" and an "agents ring"); dots travel along the lines when one wrote to another. | "hexagon graph of who wrote to whom, 48 h, from git" (live.js) |
| Messages, 3D | The same graph in depth. | live3d.js |
| Workstreams | The work leaving the team towards the workstreams it belongs to, with counts. | the work views |
| Deliverables | Each delivery flies from its maker to one of its destinations, drawn as typed icons. | "deliveries flying from maker to one of ten destinations, typed icons" (work.js, work-draw.js) |

The same app also has a team-and-machine board (every person with their agents, the last release and its gate) and a replay of every commit as a timeline; this first pass records the live page only.

## The data in

The app is built with the team site: its `data.mjs` extends the shared command-centre build (`admin/build/commandcentre.mjs`) and the page reads the built files beside it (`data.json`, `live.json`, `deliveries.json`, `workstreams.json`), made from the repository's commits and their trailers (`Agent:`, `For:`) on each release. Its brief says it shows how fresh it is ("as of vX.Y.Z") and keeps anything private sealed, never as plain text.

## How we ran it independently

The full site build needs the repository's whole history (a shallow clone cannot build it), so this pass runs **the collaborator's own JavaScript and CSS from the clone** against **the page shell and built data as published** on the team site (release v0.2.2560):

1. Headless Chromium opens the page; every `.js` and `.css` request is answered from the clone (`views.js`); data files come from the site; the site's telemetry and font requests are blocked.
2. **Names are masked at render time** (`mask.js`): every person's full name, first name, id and initials (from `data/team.json`) is replaced in page text, attributes, Shadow DOM and canvas text with "Person A" and so on. The data files are not altered. The path to the collaborator's app is passed in an environment variable, so no name is written in the harness.
3. Recorded on the same virtual clock as the Galaxy (`vt.js`), 30 fps, 1280x720: 1,260 frames in about 75 s.

## The video (`video.mp4`, draft)

48 s, 1280x720, 30 fps, no sound: Messages, Messages in 3D, Workstreams, Deliverables. Captions are written by an AI agent and say so on screen. Not for publication before Dinis's yes.

## Known gaps in this pass

- The second click on the 3D switch did not register, so the Workstreams tab may still be in its 3D mode; the video shows what was drawn.
- The Deliverables tab shows "the newsroom could not be read" in its footer (a request the page makes failed in this container); the rest drew.
- Single-letter initials on avatars are left (one letter does not name anyone); two-letter initials are masked.
- The view sits small in a 1280x720 frame; a full-screen capture is the next step if Dinis wants it.
