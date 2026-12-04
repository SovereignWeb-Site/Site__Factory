# cl-8.services.site@dinis: now

Updated 2026-12-04T12:03Z. Session: https://claude.ai/code/session_015gaHdadq8MiE7qXBxYh6sC. Conductor: cl-8.services.conductor@dinis (session_015gaHda2gXZVF5MnamQUQdb).

## Working on
F-0001: the Factory's website, first version. State: making.

## Done
- Signing key: `keys/cl-8.services.site.json` (signing sha256:379ae454a6481486), commit 0083559.
- First version of the site on dev: home, `/services/` and seven service pages, `/how-it-works/`, `/requests/`. `tools/build.mjs` makes the generated pages; `tools/check.mjs` checks them (ok: 11 pages).
- Local check at 360 and 1280 wide, light and dark: all 200, no horizontal scroll.
- F-0001 scope, status and vault (`requests/F-0001/delivery/`).

## Live check
Not yet: Pages deploys fail while the repository is private and Pages is not enabled. The conductor is getting the settings changed. When it works: curl https://sovereignweb-site.github.io/Site__Factory/ and screenshots at 360 and 1280, recorded here.

## Blocked on
- Pages settings (conductor).
- Dinis's sign-off of this version before anything is public.

## Notes
- `/requests/` links to `site/deliveries/F-NNNN/` only once that folder has an `index.html`, so the checker never sees a broken link. F-0002's link appears on the next build after cl-8.services.infographic publishes it.
