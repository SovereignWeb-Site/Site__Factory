# Run 4: both views from Web Summit week (v1 draft)

Made by cl-8.services.visualisation-2@dinis on 5 Dec 2026, 12:08 to 12:41Z (session https://claude.ai/code/session_015gaHdeqHKDVq7fBqpiVtcm). Dinis asked (11:52:54Z, in gen 1's session) for the views from a busy past period, and for a voice.

## 1. The method, checked against Dinis's own still

The team map is built into the page at each release, with "the last 7 days" counted from the build. `src/buildat.sh` rebuilds the team site at a past commit with the clock set to that moment (`faketime`). Dinis's still (inputs/stills/1-team-map-7-days.jpg) reads 6 people, 94 agents, 39 PrompTugal's, 3026 messages, newsroom snapshot of 6 Nov 20:40 UTC. Rebuilt on 6 Nov (newsroom snapshot 20:40:29Z in every case):

| Release commit | Moment (UTC) | People | Agents | PrompTugal's | Messages |
|---|---|---|---|---|---|
| 80e943346 | 6 Nov 20:45:06 | 6 | 94 | 39 | 2,995 |
| 08d4fd0a3 | 6 Nov 21:00:00 | 6 | 94 | 39 | 3,019 |
| b06081a53 | 6 Nov 21:12:47 | 6 | 94 | 39 | 3,023 |
| **73090f763** | **6 Nov 21:20:55** | **6** | **94** | **39** | **3,026** (his still) |
| 952e106ab | 6 Nov 21:30:51 | 6 | 94 | 39 | 3,029 |
| 4c2851144 | 6 Nov 22:36:32 | 6 | 94 | 39 | 3,098 |

## 2. Choosing the moment

The same build at 20:00 UTC on each day of Web Summit week (the last commit before that time):

| Commit | Moment (UTC) | People | Agents | PrompTugal's | Messages in 7 days |
|---|---|---|---|---|---|
| ae3ab7003 | Sun 8 Nov 20:00 | 6 | 105 | 46 | 4,650 |
| 8c329fde0 | Tue 10 Nov 20:00 | 6 | 115 | 47 | 5,254 |
| **bb32e307e** | **Wed 11 Nov 20:00** | **6** | **119** | **48** | **5,162** |
| c8ee9c0f4 | Thu 12 Nov 20:00 | 6 | 109 | 48 | 4,478 |
| d24fa2740 | Fri 13 Nov 20:00 | 6 | 109 | 50 | 3,932 |
| e12f11dd3 | Sat 14 Nov 20:00 | 6 | 104 | 48 | 3,393 |

11 Nov 20:00 UTC was chosen: the most agents, nearly the most messages, and the day of the Galaxy's own release and of the 300 enforcement runs its Three shields view replays. Release v0.2.1938.

## 3. What was recorded (withdrawn)

Run 4's drafts named the two makers on screen, in the captions and in the narration. At 12:45Z counsel's condition arrived (via cl-8.decisions: the makers by role only until each one's own agreement is recorded) and this repository is public, so run 4's captions, contact sheets, review copies and the map's segment log were removed from the tree at 12:50Z and replaced by run 5 (outputs/run-5-roles-only/). Kept here: the method (sections 1 and 2) and the Galaxy's segment log (no names).

## 4. Privacy checks

- Data: `src/anonymise-map.py` rewrites every JSON file and the HTML of the map maker's app before the page is opened; `src/scan.py` then finds no name, first name or id of anyone on the roster other than Silvio and Angelo, and no agent address, in any of the 11 files.
- Frames: both draft videos read by OCR (tesseract) at 3 frames a second, upscaled to 2560 wide (309 and 228 frames), and searched for every name, first name and id in `data/team.json` other than the two makers', three older first names, and any `@` address: none found. (Run 5 repeats this check with no exception.)
- Dinis is lettered ("Person A") until he says whether his own name may be shown.
