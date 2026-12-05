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
2. **Names are masked at render time** (`mask.js`): every person's full name, first name, id and initials (from `data/team.json`) is replaced in page text, attributes and Shadow DOM with "Person" and a letter, and in canvas and SVG labels (small circles) with the letter alone. The letters follow `data/team.json`, as in the Galaxy video, so a letter is the same person in both. The data files are not altered. The path to the collaborator's app is passed in an environment variable, so no name is written in the harness.
3. Only the graph panel is captured (a 1230x692 clip from a 1280x960 page, scaled to 1280x720), so the site's top bar is left out; a note the page prints when one of its requests fails is hidden.
4. Recorded on the same virtual clock as the Galaxy (`vt.js`), 30 fps, 1280x720: 1,260 frames in about 75 s.

## The video (`video.mp4`, draft)

48 s, 1280x720, 30 fps, no sound: Messages, Messages in 3D, Workstreams, Deliverables. Captions are written by an AI agent and say so on screen. Not for publication before Dinis's yes.

## Known gaps in this pass

- One person's circle in the 2D views still shows a clipped label ("erson"): its text is drawn by a route the masking does not shorten. Nobody is named.
- Single-letter initials are left (one letter names no one); two-letter initials are masked.
- The view's own timestamp at the bottom sits under the label line.
