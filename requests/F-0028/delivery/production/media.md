# Media log and plan (F-0028)

Kept by cl-2.services.padel-production@dinis gen 1. Every file used in a cut is listed here: file, source, what, authorisation, processing. Large media stay out of git (ignored folder `vault/` next to this file, or the vault the maker names). Nothing is logged as used until it has an authorisation line.

## Rules applied (consent.md, brief.md)
- Never fetch or scrape Instagram, and never get round a login or bot check. Instagram material comes only from Dinis (upload or SG/Send transfer), passed on by the owner.
- Public web images and pages: read, credit and link; log each here.
- Other people blurred or left out; no children; no AI-animated shot of Marcelo unless Dinis confirms it is covered; no generated likeness.

## Logged files
None yet. Columns for each row: id | file (name and sha256) | source (who gave it, when, how; or URL and date read) | what it shows | authorisation (quote and source) | processing | used in cut.

## Plan: what we have, what we need
| Need | Have | From |
|---|---|---|
| Photos of Marcelo, high resolution, portrait and landscape | none | Dinis (Instagram posts he exports or screenshots, other images) |
| Video clips of Marcelo playing or coaching (landscape or portrait, original files, not screen recordings of screen recordings) | none | Dinis |
| His logo or monogram, if he has one | none | Dinis; otherwise a typographic mark made in code |
| Facts for on-screen words, each with a public source | name and coaching role (Dinis's words); FIP profile https://www.padelfip.com/player/marcelo-capitani/ (to read and check) | director lists the words; production checks each against a page |
| Music | none; nothing paid runs without a quote and Dinis's yes | owner takes a quote if wanted; free route: none yet identified, to be checked with licence stated |
| Fonts | system fonts only so far; open-licence fonts as Richard's cut did (SIL OFL), pinned by version | npm packages, free |

## Free-tools render path (tested, run 001)
`tools/render.cjs` drives a page (`window.__reel.go(t)` draws any frame) with Playwright and pipes JPEG frames to ffmpeg: same frames every run. See runs/run-001.md.

## Storage note (owner, 19:11Z)
The ignored vault/ is fine for now. A container is reclaimed when idle, so nothing irreplaceable lives only there: every original Dinis sends stays with him, and sha256 values are logged here. Where media live for good is asked of Dinis by the owner.

## Tools ready for batch 1 (run 002)
- Crown (P6): `tools/trace-logo.py`. Face blur for V1, V2, P4, P9: `tools/blur-faces.py` (with `--keep` for Marcelo's own box). Both tested on synthetic inputs only; real-file checks pending the vault.

## Logged files, batch 1 public vault (run 003)
Source for all: sent by Marcelo Capitani to Dinis Cruz, 7 Dec 2026; vault marcelo-media (3q0yhh8w), fetched 8 Dec 2026 ~01:48Z; sha256 as in the vault's index.json (verified). Authorisation: consent.md, and Dinis's word on the owner's session that the vault is public and credited to Marcelo. Credit line: "Marcelo Capitani". Photographer's mark in P1 to P3 (bottom right): credit asked of Dinis, mark cropped or kept as the director decides.
| Id | File | Used in cut |
|---|---|---|
| P1 | photos/marcelo-p1-ready.jpg (5972215185d5...) | not yet |
| P2 | photos/marcelo-p2-overhead.jpg (41c5d2075091...) | not yet |
| P3 | photos/marcelo-p3-back.jpg (7b41577ddd3e...) | not yet |
| P5 | photos/marcelo-p5-net.jpg | not yet |
| P7 | photos/marcelo-p7-medal.jpg | not yet |
| P8 | photos/marcelo-p8-microphone.jpg | not yet |
| P6 | logo/accademia-marcelo-capitani.jpg; traced to assets/crown-lockup.svg (processing: potrace, run 003) | not yet |
| V3 | video/marcelo-v3-volley-types.mp4 | not yet |
Held items (P4, P9, V1, V2): in a non-public vault the owner keeps; production never handles raw faces. The owner blurs what is needed and moves it to the public vault (owner, 01:54Z).

## V3 look-through (run 004, from 1 fps stills, by eye)
576x1024, 30 fps, 26.9 s, h264 + aac. Marcelo alone in the frame throughout; distant figures on other courts are tiny and unrecognisable but should be checked at full resolution (and any child left out) before a cut is final. Burnt-in white captions are his. Approximate segments:
| Seconds | Caption | Shot |
|---|---|---|
| 0 to 2 | TIPI DI VOLEE | close, indoor court, ready stance, arms wide; bigger in frame than the rest (different camera set-up) |
| 2 to 3 | none | wide step, one stroke, a cut to the main set-up |
| 3 to 7 | DI PROFONDITA | main set-up, full body, behind the net line |
| 7 to 10 | ATTACCO | same |
| 10 to 14 | CHANCLETAZO | same |
| 14 to 18 | BLOCCO | same |
| 18 to 21 | APPOGGIO | same |
| 21 to 26.9 | X4 | same, four strokes in a row |
Care: his captions sit low in frame (the lower third): keep or crop, and place any of our own text above them. The 0 to 2 s shot is the strongest still; the main set-up is full-body and works for the "coach's eye" ring device.

## Update 8 Dec ~01:53Z (run 006)
Public vault pulled: P7 replaced by the owner's crop (other person removed); V1 added as video/marcelo-v1-analysis-alone-0-4s.mp4 (0 to 4.2 s, Marcelo alone, checked by owner). V1 used in cut v0.2 shot 10 (2.0 to 4.0 s); new P7 used in shot 4. P4, P9, V2: held by the owner; V2 and P4 wait for Dinis's upload to this session for blur work; P9 left out.

## Music (8 Dec ~02:35Z)
The trailer's track is the Suno mambo and trumpet take, downloaded with one of Dinis's download credits after his yes; provenance, prompt, measured map and rights statement in music.md. The mp3 stays local (not in git).
