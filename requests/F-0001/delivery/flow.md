# F-0001 flow: what was made, in order (times UTC, from date -u)

1. About 11:59Z: session started with the conductor's brief (`prompts.md`, section 2).
2. Read the rules (CLAUDE.md, README.md, requests/README.md), the seed (`site/index.html`, `site/assets/`), and the map sections 0 to 0d and 1b (Site__Agent__Strategy dev, shallow clone).
3. Made this agent's signing key with Site__Agent__Conductor's `tools/setup-signing.sh`; first commit adds only `keys/cl-8.services.site.json` (0083559).
4. 12:00Z to 12:02Z: wrote `tools/build.mjs` (service pages, services list, how-it-works, requests list) and `tools/check.mjs`; extended `site/assets/site.css` (navigation, requests table that stacks below 640px, skip link); linked the home page cards to the service pages.
5. Ran `node tools/build.mjs` (10 pages) and `node tools/check.mjs` (11 pages, no problems).
6. Previewed locally and ran `intermediate/shots.cjs` at 360 and 1280 wide, light and dark, on six pages: all status 200, no horizontal scroll. Sample screenshots in `intermediate/local-screenshots/`.
7. Wrote `../scope.md`, `../status.json` and this vault; pushed to dev.
8. Next: once Pages is enabled, check the live URL with curl and screenshots, and record them in `team/site/now.md`; then Dinis's sign-off.
