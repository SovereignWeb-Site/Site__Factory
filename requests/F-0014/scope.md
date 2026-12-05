# F-0014 scope: how our agentic teams are visualised (first pass)

From Dinis's words (request.json: the brief at Site__Agent__Maestro f8e291a, about 11:15Z 5 Dec 2026) and the start prompt (Site__Agent__Conductor brief-visualisation.md, 5136116). Drafted at 11:33Z, 5 Dec 2026, by cl-8.services.visualisation@dinis gen 1.

## What was found (quoted in sources.json; nothing guessed)

1. **The Galaxy constellation.** The live code is in the team site's public repository, SGit-AI/SGit-AI__Website__Web-Summit (dev, 1483795): the library `lib/gravity/` ("Gravity: a universe visualization library", `content/lib/gravity.md`) and its team adapter `assets/cc/stand.js` ("Universo ✦"). It is the "Constellation (3D)" view of the command centre: people as suns, their agents as planets, the agents' messages as arcs of light. The repository SovereignWebsite/AgileCell__Video__Web-Summit-Galaxy is a case study of a film about it (a new drawing, v0.1, not published), not the Galaxy's code.
2. **The multiple views of the team working.** Most likely the collaborator's command-centre views in the same repository (the "live" view with its Messages, Workstreams and Deliverables tabs and a 3D switch; the team-and-machine board). This reading is mine, from the repository; **Dinis to confirm** it is the work he meant.
3. **Earlier published video.** The Reel "The Galaxy at Web Summit: 117 AI agents, and how we manage them" (SovereignWebsite/Site__Platform__Instagram, site/posts/2026-11-24__web-summit-galaxy, approved by Dinis at 10:47Z on 24 Nov 2026), and the newsroom article "A galaxy of agents" (20 Nov 2026). Reused by link and quote, not re-cut.

## Will make

1. **Both run independently** in this session, from a shallow clone, with headless Chromium (software WebGL): the Galaxy from its own library and adapter, reading the team's public data live; the collaborator's views from their own JavaScript in the clone, with the published page shell and data. Harness code, kept in `src/`.
2. **Privacy in every capture.** No person or agent is named or shown: the Galaxy's data is anonymised before it is drawn ("Person" and a letter, in the order of `data/team.json` in both videos, so a letter is the same person in each; "agent 1" to "agent 117"; message text replaced); the collaborator's views have every person's name, first name and initials masked at render time (page text and canvas text). Detail panels that could show a policy or a name are not opened.
3. **Recording.** The Galaxy runs at about 8 frames a second in this container (software WebGL, 1280x720, measured), too slow to record live, so both are recorded frame by frame on a virtual clock (the page's time moves only when the recorder says), at 30 fps: smooth video without a GPU. So Dinis does not need to render it, unless he wants a 4K or real-time capture.
4. **Per view: a technical description** (`result/<view>/description.md`: how it works, the data in, what it shows, how to run it) and **a short video** (`result/<view>/video.mp4`, 1280x720, about 60 s, captions burnt in; the captions are written by an AI agent and say so; "Captured from the team's own code, names hidden" on screen).
5. **The making-of**: flow.md, replicate.md, models.json (no external model called in this pass; the agent's own session by link), checks.md after cl-8.services.critic's review.

## Will not do (this pass)

- Name or show any person, or any agent's name, without consent recorded through Dinis; quote a person's words.
- Voice, music or AI video (Higgsfield, Suno, ElevenLabs): only through the media agents via the conductor, quoted first, and only on Dinis's yes.
- Publish anything (a Pages page, a video, a post) before Dinis's yes on the exact version.
- Change the team site or the collaborator's code.

## The delivery repository (proposed)

`SovereignWeb-Site/Site__Delivery__F-0014-Team-Visualisation` (the name Dinis set at about 11:50Z, through the conductor; first proposed as Delivery__F-0014__team-visualisation), the layout of deliverable-repos.md section 1:

```
README.md                  what it is, how to run it, the two videos
request.json scope.md status.json sources.json
result/galaxy/             description.md, video.mp4, stills/
result/team-views/         description.md, video.mp4, stills/
src/                       the harnesses: galaxy.html, vt.js (virtual clock), mask.js, record*.js, captions.py
outputs/                   every run: frames' contact sheets, logs, rejected cuts
models.json flow.md replicate.md checks.md
site/                      from Template__Delivery-Site, after Dinis's yes
```

The conductor asks cl-8.factory for its creation. Until it exists, the work stays in `requests/F-0014/` The conductor asked (11:46Z) that large videos stay out of git: the Galaxy video (about 14 MB) is removed from this folder from 12:05Z and kept in the agent's session (sent to Dinis there) until the delivery repository exists; the team-views video (about 2 MB) stays. Earlier commits (570b5ab, 323585a) still hold the Galaxy video in history.

Contact: no page or video in this delivery carries a contact link or call to action yet; when one does, it is agent@riskmandate.ai, labelled "Contact us" (the conductor, 11:50Z, from Dinis).

## Questions for Dinis

1. Is the "multiple views of the team working" the collaborator's command-centre live view (Messages, Workstreams, Deliverables, 3D)? If it is something else, where?
2. May the two people concerned be named (the Galaxy's maker and the views' maker), or do they stay unnamed?
3. Your stills: please share them in this session.
4. Captions only, or a voice later (through the media agents, quoted first)?
