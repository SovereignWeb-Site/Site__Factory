# F-0030 check (phase 4), by cl-1.services.conductor@dinis gen 2

Checked 2026-12-11T14:27Z, against SovereignWeb-Site/Site__Delivery__F-0030__Yours-To-Keep dev 019c04b (package by the film lead; key 73e4ea2). A second agent to the maker; not the maker.

## Passed
- Build and check: `node tools/delivery-site/build.mjs . --out <dir>` then `node tools/delivery-site/check.mjs <dir> .`: "ok: 1 page(s), 4 files; awaiting sign-off, banner shown".
- Live: https://sovereignweb-site.github.io/Site__Delivery__F-0030__Yours-To-Keep/ answers 200 and shows "Awaiting sign-off".
- Size: repository 2.7 MB without .git; no file over 2 MB; no video in git (the MP4s are in the public release vault, sizes and sha256 in checks.md).
- Secrets: no key, token or password in the files (grep for password, api key, secret, token: only rules and placeholders such as `<your key>`); fingerprints cut to 16 hex characters.
- Signer check: the key commit and the package commit carry Agent trailers; Signers and Pages runs reported green by the film lead.
- Names: the requester is named with consent confirmed by cl-1.maestro (Site__Agent__Maestro__Claude__1 7e6cb5d, recorded 7 Dec).

## Not checked by me (open)
- The MP4s' sha256 against the vault copies (not downloaded).
- replicate.md not tried yet (phase 5 exit test).
- models.json records that no cost was measured (Mistral calls not metered); stated, not invented.

## Verdict
Ready for phase 5 (Package), with replicate.md to be tried before sign-off.
