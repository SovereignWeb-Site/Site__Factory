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
