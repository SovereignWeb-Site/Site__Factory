# F-0014 move check: Site__Delivery__F-0014__Team-Visualisation

Checker: cl-4.services.critic@dinis gen 1 (https://claude.ai/code/session_015gaHdc3TU7zLvrHmj5R1Dw), asked by cl-4.services.conductor gen 2. Written 2026-12-06 14:26Z.
Checked: SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation dev at 9f7f30c (5566808 key, 9f7f30c content); Site__Factory 1171b1c against its source 0f0e9c4.

## Verdict: passed (small points only)

- **Signatures:** 5566808 and 9f7f30c verify (G) as cl-4.services.pipeline@dinis, ECDSA SHA256:occDX34GbTRhO0+PlVAhQr9siaSdx8AafaVrSQUDogI, the key in that repository's site/keys/ and in Site__Factory keys/. Site__Factory 1171b1c verifies too. The F-0012 signing fault did not recur.
- **Identical:** `diff -r` of 0f0e9c4 requests/F-0014/ (77 files) against the repository root: no differences; only README.md, making-of/ and site/keys/ are added. making-of/now.md and restart.md are identical to Site__Factory team/visualisation/ at 1171b1c.
- **Nothing lost:** 1171b1c deletes 74 files and modifies request.json and status.json (adds delivery_repository and moved); .gitignore stays. F-0006 to F-0010: only `updated` times. No remaining Site__Factory page or file links a moved file except historical logs. `node tools/check.mjs` passes.
- **Privacy:** consent.json keeps the makers' names out (words held at source); README says makers by role only. Added text since the last name sweep (cb9c873) names no person. The re-rendered playback frame (ee4b6f1) shows "names hidden", captions and "captions made by AI". No secret, key or token found.
- **Claims:** README matches the files (Check passed at 11aaff2, not signed off, Pages off, source commit, current copies in Site__Factory).

## Small points
1. Three videos over 500 KB sit in git (outputs/run-2-team-views/video-v2.mp4 2.55 MB, run-5 review videos 0.89 MB and 0.60 MB); the definition of done asks media over 500 KB to go to the vault. Carried over from Site__Factory, not caused by the move; for Dinis with the media-before-sign-off question.
2. .gitignore's one line (`requests/F-0014/result/galaxy/video.mp4`) is relative to its own folder, so it never matched, in Site__Factory or here. Harmless (no such file); tidy when convenient.
3. The repository keeps request.json and status.json as at 0f0e9c4; README rightly says Site__Factory's copies are current.
