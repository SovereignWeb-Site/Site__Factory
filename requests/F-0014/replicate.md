# Make it again

Needs: Node 18+, Playwright with Chromium, Python 3 with Pillow, ffmpeg, the Inter font (`/usr/share/fonts/opentype/inter/`). No keys, no paid service.

```bash
mkdir work && cd work
git clone --depth 1 https://github.com/SGit-AI/SGit-AI__Website__Web-Summit   # this pass: 1483795
cp /path/to/F-0014/src/* .
ln -s SGit-AI__Website__Web-Summit ws
python3 -m http.server 8765 &          # serves galaxy.html and the clone under /ws/

# The Galaxy: anonymised in galaxy.html before drawing
node shot.js                           # one screenshot and a frame-rate reading
node record.js                         # frames/ (1,560 at 30 fps) and segments.json
#   cut the dark loading frames (run 2: the 88 listed in outputs/run-2-galaxy/cut-galaxy2.json) into gkeep/, then:
python3 -I compose.py captions-galaxy.json gkeep galaxy.mp4

# The collaborator's live views: names masked at render time by mask.js
VIEW_PATH=people/<id>/app/ node views.js          # one screenshot per page (path given privately)
VIEW_PATH=people/<id>/app/ node record-views.js   # frames-views4/ (1,260, the graph panel only) and segments-views.json
python3 -I compose.py captions-views.json frames-views4 views.mp4
```

The captions files are `outputs/run-1-*/captions.json`. The data is read live, so the counts change with the team: this pass read 6 people, 117 agents, 94 with a policy (11:21 to 11:27Z, 5 Dec 2026); the collaborator's views read release v0.2.2560.

Check before sharing: look at every caption against the frames, and at a contact sheet of the frames for any name (the masking covers page text, attributes, Shadow DOM and canvas text, not text baked into images).

Where the videos are: `result/team-views/video.mp4` is here. The Galaxy video (`result/galaxy/video.mp4`, 55 s, about 14 MB) is kept out of git, in the agent's session (https://claude.ai/code/session_015gaHdarNghcMS2WabocXRB, where it was sent to Dinis) until the delivery repository Site__Delivery__F-0014-Team-Visualisation exists; it is in this repository's history at 323585a.

## v1: from a past moment (run 4)

Needs, as well: a full clone (the build reads the whole history), `faketime`, and Python 3 for the anonymiser. Set privately, never written: `APP` (the map maker's app path, `people/<id>/app`) and `GONE_NAMES` (older first names to mask, comma-separated). From a work folder holding a full clone in `ws-full/` and the files of `src/`:

```bash
git clone https://github.com/SGit-AI/SGit-AI__Website__Web-Summit ws-full
./buildat.sh 73090f763 2026-11-06T21:20:55Z wt-check     # the check: prints 94 agents, 3026 messages (Dinis's still)
./prep.sh bb32e307e 2026-11-11T20:00:00Z wt-1111         # build at 11 Nov 20:00Z, anonymise every file of the map maker's app, scan
(cd wt-1111 && python3 -m http.server 8766 &)
AT=2026-11-11T20:00:00Z OUT=frames-map node record-map.js          # the team map, 2,430 frames
python3 -I commits-at.py ws-full bb32e307e gh-1111                  # that day's 300 commits, in the API's shape
mkdir gal && cp galaxy.html gal/ && ln -s ../wt-1111 gal/ws && (cd gal && python3 -m http.server 8765 &)
WS=wt-1111 COMMITS=gh-1111 AT=2026-11-11T20:00:00Z OUT=frames-galaxy node record-galaxy.js   # 2,100 frames
python3 -I timeline.py prompts/voice-team-views.txt frames-map frames-map-segments.json tv-frames cap-team-base.json captions-team-views.json
python3 -I compose.py captions-team-views.json tv-frames team-views.mp4
python3 -I timeline.py prompts/voice-galaxy.txt frames-galaxy frames-galaxy-segments.json gx-frames cap-galaxy-base.json captions-galaxy.json
python3 -I compose.py captions-galaxy.json gx-frames galaxy.mp4
```

The `cap-*-base.json` files are the title, end and label lines of `outputs/run-5-roles-only/captions-*.json` (without `captions` and `shots`). Check before sharing: `scan.py` on every app file, and OCR of the videos searched for every name and first name in `data/team.json` (outputs/run-4-past-data/README.md, section 4).
