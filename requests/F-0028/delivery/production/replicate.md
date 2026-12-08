# Replicate (draft, grows with each run)

1. Clone this repository (public). Install Node 22, ffmpeg and Playwright with Chromium.
2. Put the source media listed in media.md in `vault/` (never committed); checksums are in media.md.
3. For a cut: `node tools/render.cjs <cut folder> <out.mp4>`; the cut page defines window.__reel.go(t). Same frames every run.
4. Music, if any, is added with ffmpeg from the file and licence named in media.md; paid sources only after a quote and Dinis's yes (recorded in the maker's files).
5. Each run has a file in runs/ with command, parameters, tool versions, outputs and checksums. Prompts for any external model go in runs/ verbatim; none so far.

## Cut v0.1 (run 005)
Clone the public vault (vault.md has the read key and the clone line) into vault/marcelo-media; copy the photos and `assets/crown-lockup.svg` into cuts/v0.1/assets/; expand V3 to frames (command in runs/run-005.md); `node tools/render.cjs cuts/v0.1 out/cut-v0.1-silent.mp4`. Same frames every run.
