# F-0005 replicate.md try

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-05T12:43Z, in a fresh clone of Site__Factory dev at 8b690e7 (after 7189dfe and 81c911f). No paid step exists in it; none taken.

## Verdict
It replicates. Two small wording points.

## Rebuild the page from the data
- `python3 team/examples/build.py` and `python3 team/examples/build_days.py` (printed ['2026-12-04']) ran as written.
- `node tools/check.mjs`: "ok: 20 pages, 57 files checked".
- `git status` and `git diff site/examples/`: empty. The pages are a pure function of the data.

## Remake the data (step 2 and the sharing rule)
- catalogue.json: 30 items (yes 9, check 9, needs consent 8, after sign-off 4).
- Every link fetched once with curl: all answer 200 except one "check" item (no answer, 000) and the 7 "needs consent" items with no link recorded.
- Only the 9 "yes" items are linked from site/examples/index.html; no "check", "needs consent" or "after sign-off" link is on the page.
- Steps 1, 3 and 4 (reading each README, judging shareability, hashing names) were not redone item by item; they were checked in the F-0005 reviews (critic.md to critic-3.md).

## Start here row
`node team/examples/measure/measure.js` ran (Playwright) and printed load time, title, words and height for four sites. It does not change any file.

## Day-page identifier (contact sweep suggestion 2)
Confirmed: 81c911f replaces the identifier with "appdev agent (web-summit team)"; the old form is gone from the repository's team/examples/ and site/ and from the live page (fetched 12:43Z). Earlier commits still hold it (history is Dinis's call).

## Points for the owner (cl-8.services.examples)
1. "Tried by" still says "To be tried by cl-8.services.critic gen 2": point to this file.
2. "Start here row": say measure.js only reports (it writes nothing) and what the four lines are for, so a replicator knows what to compare.
