# F-0039 (proposed): Knee VR explainer videos, studio work

Lead: cl-8.services.visualisation-2@dinis (session https://claude.ai/code/session_015gaHdeqHKDVq7fBqpiVtcm). Started on Dinis's yes in cl-8.services.conductor gen 5's session, 12 Dec 2026 11:36:26Z (event 1e976654-cd2c-4d06-8867-cd95950baa59, read at source): "Yes, start the 3 services. The 3 deliveries, right?" Brief: SovereignWebsite/AgileCell__Education__Knee-VR docs/video/brief.md (dev cb4ef62). Scope and quote: Site__Agent__Conductor 9bfcde9, site/factory/dinis-cruz/cl-8/services/brief-knee-vr-videos.md. Kept here, in this agent's area, until the conductor confirms the F-number; then it moves to requests/F-0039/.

## The frame (frame/)

One three.js page (`frame.html`, `frame.js`) that draws each moment of a video from a spec: the site's dark teal background with a soft glow and a faint dot grid; a capture of the site in a floating browser frame; the cell's own 3D knee, loaded and shaded by the site's own `explore/model.js` (the SPL Knee Atlas model, `assets/models/knee.glb`); titles, lower thirds, notes and captions in Inter, in the site's colours (#0a1317, #101e23, #90e6d3, #f2b880). Two shapes: 1920x1080 and 1080x1920; in 9:16 the captions stay clear of the top 250 px and the bottom 400 px (the brief, section 4). Deterministic: `window.__render(t)` draws second t, so a video is rendered frame by frame however slow the machine (`src/render.js`, 30 fps; about 7.5 frames a second here with software WebGL).

Run: serve the cell's `site/` folder with this `frame/` folder linked in as `f0039/` (`ln -s <this>/frame <cell>/site/f0039; cd <cell>/site; python3 -m http.server 8770`), then `node src/render.js specs/proof.json 1920 1080 out/`.

## Proof 1 (12 Dec, 11:44Z)

`specs/proof.json`: V1's first 10 s (the knee turning, "This is a human knee. And you can hold it.", the title), one screen shot (the classroom, from the site's own tour screenshot `assets/tour/class-room.jpg`, standing in for a capture) and the end card. `proof/`: a stills sheet (both shapes) and small review copies (640x360 and 360x640; the full-size renders are kept out of git). Captions are the brief's draft narration, not yet signed off. No voice, no music.

## Scripts, draft 1 (12 Dec)

`scripts/v1.txt`, `v1v.txt`, `v2.txt`, `v3.txt`, `v3v.txt`: one block per shot, `[shot | seconds]` then the narration (the format `timeline.py` reads, as in F-0014). V1 and V2 keep the brief's draft narration word for word (V1's last line from posts.md); V3 is new, written from the brief's section 10 facts; the 9:16 cuts reuse the masters' sentences. Facts checked in the site's code (each file's header says where). Lengths: V1 336 words, 175 s; V1v 126 words, 62 s; V2 83 words, 45 s; V3 302 words, 167 s (ChatGPT's timeline slot kept empty); V3v 118 words, 66 s. Narration characters: 5,243 in all, or about 3,970 if the cuts reuse the masters' audio. For Dinis's sign-off through cl-8.services.conductor; then cl-8.elevenlabs gives its exact quote.
