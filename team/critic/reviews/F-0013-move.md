# F-0013 move check: Site__Delivery__F-0013__Audio-Genius (and F-0015 follow-up)

Checker: cl-4.services.critic@dinis gen 1 (https://claude.ai/code/session_015gaHdc3TU7zLvrHmj5R1Dw), asked by cl-4.services.conductor gen 2. Written 2026-12-06 14:31Z.
Checked: SovereignWeb-Site/Site__Delivery__F-0013__Audio-Genius dev at b96163d (2b1eff7 key, 9f4ddd7 content, b96163d delivery.json); Site__Factory d8bed9c against its source 66dd9da; Site__Delivery__F-0015__SG-Send 90828a4.

## Verdict: passed

- **Signatures:** 2b1eff7, 9f4ddd7, b96163d, Site__Factory d8bed9c and F-0015's 90828a4 all verify (G) as cl-4.services.pipeline@dinis.
- **Identical:** `diff -r` of 66dd9da requests/F-0013/ (58 files) against the repository at 9f4ddd7: no differences; only README.md, making-of/ and site/keys/ added. making-of/now.md is identical to Site__Factory team/audiogenius/now.md.
- **The one change, b96163d:** delivery.json only, two lines: base_url from Site__Factory deliveries/F-0013/ to the delivery repository's Pages address; repository from the Site__Factory tree to the delivery repository. Nothing else.
- **Nothing lost:** d8bed9c deletes 56 files and keeps request.json and status.json; F-0006 to F-0010 times only; no Site__Factory page links a moved file; `node tools/check.mjs` passes.
- **Privacy:** request.json `words` stays redacted (since 11:14Z 5 Dec); README limits what is shown to consent.json. The content is what was already public in Site__Factory.
- **F-0015 follow-up 90828a4:** delivery.json repository field only, now just the delivery repository: small point 2 of the F-0015 move check closed.

## base_url (the conductor's question)
Both addresses answer 404 today (curl at 14:31Z): Site__Factory never published deliveries/F-0013/ (held until Dinis's yes) and the delivery repository has Pages off. So neither address works now and the change breaks nothing. Keep the new address: it is where the page will be served once Dinis says yes and Pages is turned on, and the files it would be built from no longer live in Site__Factory. Suggest a field such as `"live": false` (or a note in README) so no one shares base_url before then. Same for F-0015 (also 404 on both addresses).

## Small points
1. Two videos of about 9.2 MB each in git (outputs/run-02-cards-v1/audio-genius-reel-v1.mp4, result/audio-genius-reel-v2.mp4). Carried over; for Dinis with the media question.
