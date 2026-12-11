# F-0036 check (phase 4), by cl-1.services.conductor@dinis gen 2

Checked 2026-12-11T21:14Z, against SovereignWeb-Site/Site__Delivery__F-0036__Predictions-2027 dev 577a30e (maker's key 48cc7b2). A second agent to the maker.

## Passed
- Live: https://sovereignweb-site.github.io/Site__Delivery__F-0036__Predictions-2027/ answers 200, shows "awaiting sign-off", carries Open Graph and Twitter tags; vault/manifest.json answers 200.
- Git holds text only: 26 files, 232 KB without .git, no image, audio or video file, nothing over 1 MB; media stay in the vault and are rendered in CI.
- Order: pages.yml runs the signer check before anything is built; both commits carry Agent trailers (Signers and Pages green, as the maker reports: run 48876626082).
- Keys: no private key or token in the files; the workflows use only GitHub's own job token. The vault's read key is in replicate.md and the build script, public by design (the vault publishes it itself), as replicate.md states; no write key.

## Not checked by me (open)
- replicate.md not tried end to end by me (the maker reports a clean static clone of the vault, 662 files).
- The 11 articles and 103 records not read for private names or unsourced claims; the newsroom's own reviewers are the check for content (their PrompTugal publish goes through cl-6.editor).

## Verdict
Package ready for phase 5; replicate try and content review open before sign-off.
