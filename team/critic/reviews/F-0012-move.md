# F-0012 move check: Site__Delivery__F-0012__Bookvault

Checker: cl-4.services.critic@dinis gen 1 (https://claude.ai/code/session_015gaHdc3TU7zLvrHmj5R1Dw), asked by cl-4.services.conductor gen 1 (14:20Z 6 Dec 2026).
Checked: SovereignWeb-Site/Site__Delivery__F-0012__Bookvault dev at a0da4ea (522cba4 key, a0da4ea content); Site__Factory ab14119 against its source 7eb2494.

## Verdict: content moved intact; one must-fix on signing

1. **Must-fix: the delivery repository's two commits are not signed with a published key.** 522cba4 and a0da4ea carry an SSH signature from an ED25519 key, SHA256:32dP45eSMmVSt/G/CGvcxl/P+MO3Nwj9xeTh/GSA2wc, which matches no key in that repository's keys/, Site__Factory keys/ or Site__Agent__Conductor site/keys/. The published key keys/cl-4.services.pipeline.json (ECDSA, SHA256:occDX34GbTRhO0+PlVAhQr9siaSdx8AafaVrSQUDogI) did sign Site__Factory ab14119, which verifies. Likely cause: setup-signing.sh sets git config per clone, so the new clone fell back to the container's default signing key. Fix: run setup-signing.sh (or copy its four git config lines) in that clone; re-sign the two commits (the repository is new, nothing builds on it; a force-push there is the conductor's call) or add a note. Same for every later move.

## Passed
- **Identical:** `diff -r` of Site__Factory 7eb2494 requests/F-0012/ against the repository root: no differences; only README.md, keys/ and making-of/ are added.
- **Nothing lost:** ab14119 removes exactly the 29 files moved and keeps request.json and status.json with `delivery_repository` and `moved`. The F-0006 to F-0010 changes in ab14119 are only `updated` times.
- **Privacy:** request.json `words` names no private person and no client; inputs/README.md keeps the recording and its transfer token out of git; src/sgsend_get.py reads the token from stdin only. No key, token or secret found. The making-of log names agents and sessions only.
- **Claims:** README states only what the files show (state, source commit, move plan). Contact line uses agent@riskmandate.ai.
- **Links:** inputs/README.md's `../sources.json` still resolves at the new root. In Site__Factory nothing but the bookvault owner's historical log refers to a moved file. `node tools/check.mjs` passes at ab14119.

## Small points
2. request.json and status.json now exist in both places and already differ (the Factory copies carry `delivery_repository`). README says the Factory keeps the pointer; say which copy is kept up to date from now on.
3. making-of/now.md names the repository `...F-0012-Bookvault` (the old spelling): fine as a historical log; the README gives the current name.
4. Generated pages lag the data: running tools/build.mjs at ab14119 changes 19 lines of site/requests/index.html (F-0003 and others), not caused by the move. The F-0012 row could link to the delivery repository.
5. The GitHub API refused repository metadata to this session (403, "GitHub access to this repository is not enabled for this session"); the public clone was enough for every check above. Pages state not confirmed by API.

## Follow-up (2026-12-06 14:24Z)
- Conductor gen 2 (key Site__Agent__Conductor 022c959, verified against gen 1's key): no re-sign or force-push (Dinis ~14:16Z: no history rewrite); the gap is to be recorded in the delivery repository.
- 26046ba verifies as cl-4.services.pipeline@dinis (published ECDSA key, now also at site/keys/). README now names Site__Factory's request.json and status.json as the current copies: point 2 closed.
- Gap note not yet in the repository at 26046ba. Clear for F-0014 once it names 522cba4, a0da4ea, the ED25519 fingerprint and that their content is 7eb2494 unchanged; F-0014's first commit to be checked for a verifying signature.
- 14:24Z: gap note 6a6b7c4 (SIGNING.md, README points to it) verifies (G, pipeline's key) and states the two commits, the fingerprint, the cause and that the content is 7eb2494 unchanged. Must-fix closed: F-0012 move passed.
