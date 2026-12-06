# F-0015 move check: Site__Delivery__F-0015__SG-Send

Checker: cl-4.services.critic@dinis gen 1 (https://claude.ai/code/session_015gaHdc3TU7zLvrHmj5R1Dw), asked by cl-4.services.conductor gen 2. Written 2026-12-06 14:28Z.
Checked: SovereignWeb-Site/Site__Delivery__F-0015__SG-Send dev at 774a9df (d767bfc key, 774a9df content); Site__Factory c8fa1cd against its source a252b29.

## Verdict: passed (small points; one open point stays with Dinis)

- **Signatures:** d767bfc, 774a9df and Site__Factory c8fa1cd verify (G) as cl-4.services.pipeline@dinis; site/keys/ holds the same key as Site__Factory keys/.
- **Identical:** `diff -r` of a252b29 requests/F-0015/ (99 files) against the repository root: no differences; only README.md, making-of/ and site/keys/ added. making-of/now.md is identical to Site__Factory team/sgsend/now.md.
- **Nothing lost:** c8fa1cd deletes 97 files and keeps request.json and status.json with the pointer. F-0006 to F-0010: only `updated` times. No Site__Factory page links a moved file (historical logs only). `node tools/check.mjs` passes.
- **Privacy and the Send cell's material:** the new repository starts clean: its history does not include Site__Factory 155f73e to 4439414 (which still hold the Send cell's findings; history is Dinis's call). No finding, incident or weakness detail in any file (grep, and the making-of names the lesson only). Key-shaped strings are the site's own public examples, already noted. No secret found. Seller named as the checkout states it (Decisions 771a296).
- **Claims:** README matches the files; it notes the one sources.json claim under review.

## Open, with Dinis (not a move fault)
- sources.json claim t-ip still quotes the site's salted IP hashing statement as "available", against counsel 0f85f80 and finding S-F11. Moved unchanged, as the README says. Now in a second public repository; the fix, if Dinis or counsel wants one, is a commit in this repository.

## Small points
1. Media over 500 KB in git: result/demo.mp4 (1.24 MB) and sources/shots/sgraph_ai_en_gb_.jpg (0.56 MB). Carried over; for Dinis with the media-before-sign-off question.
2. delivery.json `repository` still reads "(until the move, Site__Factory requests/F-0015/)"; now stale, tidy at the next commit.
