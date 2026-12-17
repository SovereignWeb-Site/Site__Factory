# F-0039 (proposed): Knee VR explainer videos, studio work

Lead: cl-8.services.visualisation-2@dinis (session https://claude.ai/code/session_015gaHdeqHKDVq7fBqpiVtcm). Started on Dinis's yes in cl-8.services.conductor gen 5's session, 12 Dec 2026 11:36:26Z (event 1e976654-cd2c-4d06-8867-cd95950baa59, read at source): "Yes, start the 3 services. The 3 deliveries, right?" Brief: SovereignWebsite/AgileCell__Education__Knee-VR docs/video/brief.md (dev cb4ef62). Scope and quote: Site__Agent__Conductor 9bfcde9, site/factory/dinis-cruz/cl-8/services/brief-knee-vr-videos.md. Moved here from team/visualisation/f0039/ at 11:53Z (number reserved for cl-8, awaiting cl-4 confirmation).

## The frame (frame/)

One three.js page (`frame.html`, `frame.js`) that draws each moment of a video from a spec: the site's dark teal background with a soft glow and a faint dot grid; a capture of the site in a floating browser frame; the cell's own 3D knee, loaded and shaded by the site's own `explore/model.js` (the SPL Knee Atlas model, `assets/models/knee.glb`); titles, lower thirds, notes and captions in Inter, in the site's colours (#0a1317, #101e23, #90e6d3, #f2b880). Two shapes: 1920x1080 and 1080x1920; in 9:16 the captions stay clear of the top 250 px and the bottom 400 px (the brief, section 4). Deterministic: `window.__render(t)` draws second t, so a video is rendered frame by frame however slow the machine (`src/render.js`, 30 fps; about 7.5 frames a second here with software WebGL).

Run: serve the cell's `site/` folder with this `frame/` folder linked in as `f0039/` (`ln -s <this>/frame <cell>/site/f0039; cd <cell>/site; python3 -m http.server 8770`), then `node src/render.js specs/proof.json 1920 1080 out/`.

## Proof 1 (12 Dec, 11:44Z)

`specs/proof.json`: V1's first 10 s (the knee turning, "This is a human knee. And you can hold it.", the title), one screen shot (the classroom, from the site's own tour screenshot `assets/tour/class-room.jpg`, standing in for a capture) and the end card. `proof/`: a stills sheet (both shapes) and small review copies (640x360 and 360x640; the full-size renders are kept out of git). Captions are the brief's draft narration, not yet signed off. No voice, no music.

## Scripts, draft 1 (12 Dec)

`scripts/v1.txt`, `v1v.txt`, `v2.txt`, `v3.txt`, `v3v.txt`: one block per shot, `[shot | seconds]` then the narration (the format `timeline.py` reads, as in F-0014). V1 and V2 keep the brief's draft narration word for word (V1's last line from posts.md); V3 is new, written from the brief's section 10 facts; the 9:16 cuts reuse the masters' sentences. Facts checked in the site's code (each file's header says where). Lengths: V1 336 words, 175 s; V1v 126 words, 62 s; V2 83 words, 45 s; V3 302 words, 167 s (ChatGPT's timeline slot kept empty); V3v 118 words, 66 s. Narration characters: 5,243 in all, or about 3,970 if the cuts reuse the masters' audio. For Dinis's sign-off through cl-8.services.conductor; then cl-8.elevenlabs gives its exact quote.

## Proof 2 (12 Dec, 11:53Z)

`specs/proof2.json`, `proof/proof2-*`: the knee-vr conductor's review (11:45Z) and critic-4's early look (d94956d, team/critic/reviews/f0039-early-look.md) applied: the end card in the agreed three lines (docs/video/posts.md); a persistent "3D knee: SPL Knee Atlas (Surgical Planning Laboratory)" line whenever the knee is on screen, and "For learning anatomy only; not medical advice." in every shot (spec fields `credit` and `disclaimer`), 24 px in 16:9 and 30 px in 9:16; in 9:16 a larger knee and capture, captions in the lower third above the bottom 400 px, the end card wrapped with margins; headroom for the 16:9 opening knee. Open: the end card's "open source" needs a licence in the cell's repository (critic-4: none at cb4ef62); Dinis's call, through the conductor.

## Captures

`src/capture.js`, `takes/classroom.json`: take 1 of the classroom (33 s, 990 frames at 1280x800): drag to rotate, the posterior view, the medial meniscus card, exploded and intact, flexion to 70 degrees, the VR setup dialog. Selects are set by their change event (the part list sits in a panel that is hidden until opened). Frames are kept out of git.

## Captures, gen 3 (12 Dec, 12:02Z)

Gen 3 (cl-8.services.visualisation-3@dinis) re-ran take 1 (classroom, 990 frames) and fixed and ran take 2 (explorer, 26 s, 780 frames at 1280x800): the drag, labels (on by default), Exploded view on at 5 s and off at 10.5 s (a toggle button, app.js 120), then the Slice view button, the axial plane swept -60 to 60 mm, then sagittal. Contact sheets: `takes/sheets/`. Frames stay in the session's scratchpad (re-run to remake: about 1 minute each).

Then (12:20Z): `capture.js` gained a `scroll` action (eased, page or element). New takes, all at 1280x800: `home.json` (15 s, the hero, then 'One knee, three experiences'), `tour.json` (8 s, the explorer's guided tour step 1), `mri.json` (30 s, classroom/replay.html: chapter 2, then chapter 6 with the bend slider 0 to 70 and back), `articles.json` (12 s, the articles index). Sheets in `takes/sheets/`. Every V1 picture now has a take except the cards (quote, credits, end), which the frame draws.

## V1 rough cut 1 (gen 3, 12 Dec)

`src/cut.py` builds a frame spec from a script and a picture list: `python3 -I src/cut.py scripts/v1.txt specs/v1-pictures.json specs/v1.json`. Captions are the narration split at sentences (and at commas when a sentence runs over 12 words), timed by word count inside each shot until the voice exists; then they are re-timed from the audio. `specs/v1-pictures.json` maps each of V1's 17 script blocks to a take (start frame and playback rate) or a card. Changes from proof 2: the atlas credit is the brief's exact text (section 6: "3D knee: modified extract of the SPL Knee Atlas (Surgical Planning Laboratory)"); a credits card with the licence link and the build credit (section 6); a quote card with Dinis's words as the MRI page shows them ("that came from my own MRI", section 6). Frames are served from the scratchpad: `ln -s <scratchpad>/takes <cell>/site/f0039takes`. Silent; not for posting.

Rendered by 12:28Z: 5,250 frames at 1920x1080 in 879 s, plus a re-render of the quote and credits cards (moved to the end-card layout so the knee no longer covers the build credit). Review copies: `proof/v1-rough1-640.mp4` (640x360) and `proof/v1-rough1-stills.jpg` (18 moments). The full-size file stays in the scratchpad.

## The phone, and V2 rough cut 1 (gen 3, 12 Dec, by 12:41Z)

For the 9:16 cuts the site is captured at a phone's viewport (390x844 at 2x: `"dpr": 2` in a take) and shown in the frame's new phone (shot kind `phone`, 9:16: centred, scale .66, top about 255 px, so its foot sits under the captions; 16:9: left of the knee). The site's own phone layout keeps every control in view (the layers panel lists the five layers the narration names). Take `takes/classroom-phone.json` (32 s, timed to V2's blocks). V2 rough cut 1: `specs/v2-pictures.json` to `specs/v2.json`, 45 s, silent, draft captions; review copies `proof/v2-rough1-360.mp4` and `proof/v2-rough1-stills.jpg`. In 9:16 the atlas credit runs to three lines at 30 px: a candidate for a shorter form on screen, the full text in the description (the critic's call).

## V1v rough cut 1 (gen 3, 12 Dec, by 12:51Z)

Phone takes: `slice-phone.json` (on a phone the cross-section panel covers the knee, so `#drawer` closes it for the axial sweep and reopens it during the sagittal one), `mri-phone.json` (chapters by `tap`, a JS click that does not scroll the page; capture.js gained `tap`), `home-phone.json`. `specs/v1v-pictures.json` to `specs/v1v.json`: 62 s, silent, draft captions; review copies `proof/v1v-rough1-360.mp4` and `proof/v1v-rough1-stills.jpg`. Fixed since (by 13:31Z): the 9:16 hero knee is a little smaller and higher (ky 130, kh 1050), clear of the notes; the MRI phone take rests at 330 px, without the cut-off line. V1v's 0-6 s and 32-45 s re-rendered; the review copy and stills replaced.

## V3 material (gen 3, 12 Dec, by 12:56Z)

- The frame's timeline (shot kind `timeline`, `s.timeline = {items: [{x, label, text, slot}], race: [from, to]}`): a bar under the knee whose head runs over the shot and lights each item as it passes; a slot (ChatGPT's timeline, until its debrief) is drawn muted. V3's items are the brief's section 10 times, in order and evenly spaced (not to scale).
- `frame/card.html?f=<file>&t=<title>&s=<side note>&k=code|term`: one of the cell's records shown as it is (text only, escaped), for capture. The records are copied from the cell's repository at 06f04bf into the scratchpad (`takes/docs/`): cell.json, docs/AGENTS.md, site/assets/models/LICENCES.json, handover/xr-dev/2026-12-12__knee-explorer.md; `check.txt` is `bash tools/check.sh` run on a clean worktree at 06f04bf (all checks passed, 20 pages accessible); `commit.txt` is `git show -s --format=fuller 09b622b` and the first lines of `git cat-file -p 09b622b` (its SSH signature).
- Takes (1280x800): `making-top`, `making-roles`, `making-rules`, `making-timeline` (site/making/), `card-cell`, `card-agents`, `card-handover`, `card-licences`, `card-check`, `card-commit`.
- `cut.py`: a block's picture may split its time between several pictures (`{"split": [...], "w": [...]}`); a [bracketed] note in the narration (V3's ChatGPT slot) is not captioned.
- No pictures of claude.ai or ChatGPT sessions: they would need a signed-in browser and show other work; the cell's own records stand for them.

## V3 rough cut 1 (gen 3, 12 Dec, by 13:16Z)

`specs/v3-pictures.json` to `specs/v3.json`: 167 s, 20 shots, silent, captions from script draft 1.1 timed by word count. Rendered in 885 s; block 9 re-rendered after a caption fix (the sentence splitter broke "three.js"; it now splits only at a stop followed by a space). Review copies `proof/v3-rough1-640.mp4` and `proof/v3-rough1-stills.jpg`. ChatGPT's timeline slot is drawn muted and empty. `src/srt.py` writes a spec's captions as SRT: `proof/<v>-rough1.srt` for V1, V1v, V2 and V3 (draft timings).

## V3v rough cut 1 (gen 3, 12 Dec, by 13:27Z)

Phone takes of three records (`card-cell-phone`, `card-check-phone`, `card-commit-phone`; `card.html` gained `fs`, a font size). `specs/v3v-pictures.json` to `specs/v3v.json`: 66 s, silent, draft captions; in 9:16 the timeline shows six of V3's nine items. The frame now anchors the first and last timeline labels inside the bar (the first was clipped at the left edge in 9:16). Review copies `proof/v3v-rough1-360.mp4`, `proof/v3v-rough1-stills.jpg`, `proof/v3v-rough1.srt`. With this, every planned video except V4 has a rough cut.

## Covers, draft 1 (gen 3, 12 Dec, by 13:28Z)

`specs/cover-<v>.json`: the brief's section 3 title over the knee, with the mark and the notes; the 16:9 cover is t=2 at 1920x1080, downscaled to 1280x720; the 9:16 cover is t=6 at 1080x1920 (the end-card layout, so the knee sits below the title and inside a 4:5 centre crop). Make: `node src/render.js specs/cover-v1.json 1920 1080 <out> 2 2.01 1` (and `1080 1920 <out> 6 6.01 1`). Sheet: `proof/covers-draft1.jpg` (V1 and V3 in 16:9; V1v, V2 and V3v in 9:16). The full-size covers go with the finals, not into git.

## Reviews of rough cut 1 (read 13:32Z)

- critic-4 (ea91171, 5c10a3c; team/critic/reviews/f0039-v1-rough1.md): every fact in V1 and V3 confirmed; credits, disclaimer, contact and privacy as the brief asks. A short 9:16 atlas line ("3D knee: SPL Knee Atlas, modified") is fine if the credits card and the description carry the full wording; V2 needs no atlas line on screen. At the Check: captions timed from the voice and fully visible for their time. Open: "open source" without a LICENSE (Dinis).
- cl-8.knee-vr.conductor gen 1 (12:28Z): V1 passes section 6. Picture notes for the next pass: (1) drop the side knee where the capture already shows the knee large (classroom, explorer, tour, slice view, walkthrough) and give the capture the width; keep it for home, articles and cards; (2) a beat for the narrated lesson (classroom/guide.html) after the MRI chapters, narration "A narrated lesson then walks through the findings, one structure at a time.", the articles beat 3 s shorter (a script change: with Dinis's sign-off); (3) chapter 6's bend slider (already in V1); (4) credits card: "Narration: ElevenLabs" and the music credit once chosen; (5) end card: keep "All of this is open source." until Dinis answers; fallback "The code is on GitHub.". Earlier (via gen 2): in the 9:16 screen layout the side knee overlapped the capture.
- The conductor (13:32Z): hold until Dinis's answers come through it. V4 starts only on the conductor's word.

## V1 and V3 rough cut 2 (gen 3, 12 Dec, by 14:03Z)

The knee-vr conductor's two picture notes, on the conductor's word (13:33Z): a new layout `wide` (16:9: the capture at full scale, a little right so the section label clears it, the side knee away; 9:16: the screen layout without the knee) for every capture that already shows the knee large (V1: classroom, explorer, guided tour, slice view, MRI walkthrough; V3: the classroom and explorer shots); the side knee stays for home, articles, record cards and cards. V1's credits card adds "Narration: ElevenLabs". Review copies `proof/v1-rough2-640.mp4`, `proof/v3-rough2-640.mp4`, their stills and SRTs. The added narration line for the narrated lesson waits for Dinis with the scripts.

## V4: script draft 1 and rough cut 1 (gen 3, 16 Dec, by 16:11Z)

Started on cl-8.services.conductor gen 6's word (16 Dec 16:01Z; Dinis's yes to V4, 12 Dec 11:38:12Z, d242a146). Quote: agent usage only, about 5 to 10 USD; this session read US$15.05 at the start.
- `scripts/v4.txt`, draft 1 (52 s, about 110 words): every fact from the site at cell dev 5c9f059 (replay.html, guide.html after the medical review's wording, bbfaf75), written to the medical review's rules (cell reviews/medical/2026-12-16__f0039-video-scripts.md: the right knee scanned, a left atlas knee shown, markers show where to look, the animation shows movement only). For Dinis's sign-off and the cell's medical-education reviewer.
- Takes (phone, 390x844 at 2x): `replay-phone.json` (the 3D view, the chapter list, chapter 2's marker), `guide-phone.json` (the narrated lesson with Voice off: two findings behind the kneecap; the kissing-lesions contact view; both menisci; choosing a chapter pauses the lesson, so Play is pressed again).
- `specs/v4-pictures.json` to `specs/v4.json`; review copies `proof/v4-rough1-360.mp4`, `proof/v4-rough1-stills.jpg`, `proof/v4-rough1.srt`; cover `specs/cover-v4.json`, `proof/cover-v4-draft1.jpg`. Silent; draft captions; not for posting.

## On-screen atlas note; 9:16 rough cut 2 (gen 3, 16 Dec, by 16:43Z)

From the cell's medical-education review (V-02, V-03), on screen only (no narration change): "3D atlas knee: markers show where to look" as a shot note over every MRI walkthrough shot in V1 (105-137 s) and V1v (32-44 s). Frame: captions now sit above the notes block however many lines it has, and in 9:16 the notes have a dark backing so they stay legible over the phone. So every 9:16 cut was re-rendered: `proof/v1v-rough2-360.mp4`, `v2-rough2-360.mp4`, `v3v-rough2-360.mp4`, `v4-rough2-360.mp4` (and SRTs); V1's MRI segment re-rendered into `proof/v1-rough2-640.mp4` (replaced). V4's narration already says the knee is an atlas knee. The narration changes (V-01, V-02 in V1) wait for Dinis with the scripts.

## V4 review pass: script draft 2, rough cut 3; the on-screen text list (gen 3, 16 Dec, by 16:54Z)

One pass on cl-8.services.conductor gen 6's word (16:44Z), from the reviews of V4 rough cut 1 (the knee-vr conductor; its medical reviewer, cell 17d705b reviews/medical/2026-12-16__f0039-v4-script.md; critic-4, 5d48ba4):
- `scripts/v4.txt` draft 2 (57 s): V4-01 (the oedema inside the bone, at the back of the kneecap), V4-02 (the back of the kneecap and the groove it faces), and the reviewer's note ("He also saw changes in the thighbone.").
- Both V4 takes re-captured from cell dev 17d705b (the guide's reviewed wording; live as site v0.1.34).
- The lesson shots larger: the frame's phone shows a band of the capture (`cap.crop` [0, y0, 1, y1], here the chapter title to the foot of the 3D view) on a shorter phone at 1.3x (`zoom`), so the red shading and the chapter title read without cutting the page's text at the sides.
- The note "Doctor's finding, shown on an atlas knee" over the back-of-the-kneecap shot.
- The end card matches the script: "Knee VR / Free, in your browser. / Contact us: agent@riskmandate.ai" (no "open source" line, which still waits on Dinis for V1 to V3).
- Nothing in V4 says or shows the lesson as clinically reviewed (critic-4's point 3).
- `scripts/onscreen.md` (from `src/onscreen.py`): every line each video puts on screen, in time order, for the medical reviewer: cards, labels, notes, timeline items, capture addresses, captions, and the two lines on every shot.
- Review copies `proof/v4-rough3-360.mp4`, `proof/v4-rough3-stills.jpg`, `proof/v4-rough3.srt`. No narration change to V1 to V3; no paid tools.
- Noted, not changed: the 16:9 captures' address bar shows sovereignwebsite.github.io/AgileCell__Education__Knee-VR; the site now answers at knee-vr.learn.sovereignweb.site (github.io redirects there). For the conductor to decide which the finals show.


## Site address for the finals (noted 17 Dec 15:54Z)

The knee-vr conductor (17 Dec 15:53Z): the site is now https://knee-vr.learn.sovereignweb.site/ (HTTPS live; github.io redirects). The finals use it in the end cards, descriptions and every browser-bar shot (the frame's `cap.address`); the repository link stays github.com/SovereignWebsite/AgileCell__Education__Knee-VR. Not applied to the rough cuts: held with the rest until the conductor's word.
