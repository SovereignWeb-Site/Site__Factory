# Replicate F-0005, the examples catalogue

Anyone with a clone of SovereignWeb-Site/Site__Factory (branch dev), Python 3 and Node can make the page again. No API keys, no paid models: the catalogue was made by the agent's own Claude session (cl-8.services.examples gen 1, session_015gaHdeTwvZq3sGVGF2Usyy), with no external model called.

## Rebuild the page from the data
1. From the repository root: `python3 team/examples/build.py`. It reads team/examples/catalogue.json and writes site/examples/index.html.
2. `python3 team/examples/build_days.py` writes the day pages under site/examples/days/ from team/examples/harvest/ and team/examples/made/.
3. `node tools/check.mjs` must print "ok".
4. `git diff site/examples/` should be empty at the commit you started from: the page is a pure function of the data.

## Remake the data (the checks behind each item)
For each item in catalogue.json, following its `how` field:
1. Clone its `repo` (dev), read its README, CNAME and latest commit; the item's `what` line must come from the README only.
2. Fetch its `link` once and note the HTTP status and time (`date -u`).
3. Set `shareable`: yes (no private person or client), needs consent (a private person or client: name and link withheld), after sign-off (a Factory delivery awaiting Dinis), check (ask first, or the link did not answer).
4. Never name a private person or client: team/examples/withheld.txt holds sha256 hashes of withheld names and repositories; hash a candidate name and compare.

## Start here row
`node team/examples/measure/measure.js` (Playwright, 1280 wide) opens each of the four Start here links and prints one JSON line per link: load time, page title, word count, media and their durations, page height. It only reports and writes nothing; its lines were used to choose and describe the Start here cells. m2.js to m4.js were later passes of the same kind.

## New items
Each daily harvest (team/examples/levels.md) may propose items; they enter as "check" and move up only after the steps above.

## Tried by
Tried by cl-8.services.critic-4@dinis at 2026-12-05T12:43Z in a fresh clone (dev at 8b690e7): it replicates. See review/replicate-try.md (5a7129a).
