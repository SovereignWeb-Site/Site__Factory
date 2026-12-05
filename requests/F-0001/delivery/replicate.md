# Replicate F-0001

Anyone can make this site again from this repository.

1. Clone: `git clone -b dev https://github.com/SovereignWeb-Site/Site__Factory && cd Site__Factory` (Node 22 or later; no packages needed).
2. Content: the pages' words are in `tools/build.mjs` (the `SERVICES` list and the page bodies) and `site/index.html`. Change them there, using only the sources in `requests/F-0001/scope.md`.
3. Build: `node tools/build.mjs` writes `site/services/`, `site/how-it-works/` and `site/requests/` (the requests list is read from `requests/F-NNNN/request.json` and `status.json`), and rewrites the parts of `site/index.html` between the `<!-- build:steps -->` and `<!-- build:deliveries -->` markers (the phases and the published deliveries); the rest of the home page is written by hand.
4. Check: `node tools/check.mjs` must print `ok`.
5. Preview: `cd site && python3 -m http.server 8765`, then open http://localhost:8765/. For screenshots and the no-horizontal-scroll check at 360 and 1280 wide, light and dark: `node requests/F-0001/delivery/intermediate/shots.cjs http://localhost:8765/ <out-dir> "" services/ how-it-works/ requests/` (needs Playwright with Chromium).
6. Publish: push to `dev`; `.github/workflows/pages.yml` checks the site and deploys `site/` to GitHub Pages. A new copy of the repository first needs an admin to turn Pages on with GitHub Actions as the source (Settings, Pages); until then the deploy is skipped cleanly.

To ask an agent to do it again, give it the brief in `prompts.md` (section 2).
