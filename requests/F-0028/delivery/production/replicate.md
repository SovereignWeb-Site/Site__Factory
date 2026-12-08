# Replicate (draft, grows with each run)

1. Clone this repository (public). Install Node 22, ffmpeg and Playwright with Chromium.
2. Put the source media listed in media.md in `vault/` (never committed); checksums are in media.md.
3. For a cut: `node tools/render.cjs <cut folder> <out.mp4>`; the cut page defines window.__reel.go(t). Same frames every run.
4. Music, if any, is added with ffmpeg from the file and licence named in media.md; paid sources only after a quote and Dinis's yes (recorded in the maker's files).
5. Each run has a file in runs/ with command, parameters, tool versions, outputs and checksums. Prompts for any external model go in runs/ verbatim; none so far.

## Cut v0.1 (run 005)
Clone the public vault (vault.md has the read key and the clone line) into vault/marcelo-media; copy the photos and `assets/crown-lockup.svg` into cuts/v0.1/assets/; expand V3 to frames (command in runs/run-005.md); `node tools/render.cjs cuts/v0.1 out/cut-v0.1-silent.mp4`. Same frames every run.

## One command (from cut v0.6)
From requests/F-0028/delivery/production: `bash tools/assemble.sh` (clones or pulls the public vault, verifies every sha256 against its index.json, copies photos and the traced crown, expands V1, V3 and V4 to frames, links the cut folders to the shared assets), then `node tools/render.cjs cuts/v0.8 out/cut-v0.8-silent.mp4` (earlier cuts render the same way). Needs sgit, ffmpeg, Node with Playwright. Same frames every run.

## Rendering a cut (default: parallel parts)
Every cut is rendered in three parallel parts and joined without re-encoding, with one command: `tools/render-parts.sh cuts/<version> out/<name>-silent.mp4 [parts=3] [total=34.5]`. For v3.6 the sound is added with `tools/mux-v36.sh out/cut-v3.6-silent.mp4 out/cut-v3.6-take-a.mp4`. See runs/run-020.md.
