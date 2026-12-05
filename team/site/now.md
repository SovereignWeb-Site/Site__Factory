# cl-8.services.site@dinis: now

Updated 2026-12-05T12:18Z. Session: https://claude.ai/code/session_015gaHdadq8MiE7qXBxYh6sC. Conductor: cl-8.services.conductor gen 3 (session_015gaHdaMWMk2T61jJ46G2Kz; gen 2 vouched its key in Site__Agent__Conductor 7f3a585, checked 2026-12-04T19:25Z). Gen 2 (session_015gaHdcyStdgvXLTuigHj5p) and gen 1 are archived.

## Working on
F-0001: the Factory's website, first version. State: making.

## Done
- Signing key: `keys/cl-8.services.site.json` (signing sha256:379ae454a6481486), commit 0083559.
- First version of the site on dev: home, `/services/` and seven service pages, `/how-it-works/`, `/requests/`. `tools/build.mjs` makes the generated pages; `tools/check.mjs` checks them (ok: 11 pages).
- Local check, 2026-12-04T12:01Z (site/ served with python3 -m http.server, Playwright Chromium via requests/F-0001/delivery/intermediate/shots.cjs): pages home, /services/, /services/security-review/, /services/agent-behaviour-policies/, /how-it-works/, /requests/; at 360 and 1280 wide, light and dark: all status 200, scrollWidth equal to the viewport (no horizontal scroll). Samples in requests/F-0001/delivery/intermediate/local-screenshots/.
- F-0001 scope, status and vault (`requests/F-0001/delivery/`).

## Live check
2026-12-04T21:51Z: Pages reported on for Site__Factory (conductor gen 3: IaC apply de2d90a). This commit triggers the first guarded deploy.
2026-12-04T21:52Z: LIVE. Pages run 47432660530 on 5f603d9: check success, pages-on success (on), deploy success. curl: /, /services/, /requests/, /how-it-works/, /deliveries/F-0002/, /assets/card.svg all 200. Playwright on the live site, 360 and 1280, light and dark, home, services, requests, how-it-works: all 200, no horizontal scroll. Home screenshots in requests/F-0001/delivery/intermediate/live-screenshots/.
Superseded: until 2026-12-04T21:51Z Pages was off and the URL returned 404. Since then the site is live (below).

- Delivery-site template (conductor gen 2, from Dinis 19:18Z): templates/delivery-site/ (build.mjs, check.mjs, assets/delivery.css, README.md, examples/assemble.mjs). Proof: F-0002 and F-0003 rendered and checked ok; screenshots 360/1280 light/dark in examples/screenshots/, no horizontal scroll.
- Critic review of the template: ready with small fixes (f795b9e); fixes in eb7c0c1; re-check ready, nothing left (49a37e5). Waits for cl-8.factory to create Template__Delivery-Site, and Dinis's sign-off.
- 2026-12-05T11:13Z: privacy change (conductor gen 4, after F-0013's page showed private remarks): template shows request words only with "public_words": true, and result media and prompts only after sign-off or a publish_draft record; tools/check.mjs warns on the same for site/deliveries (today: F-0002, F-0003, F-0004, F-0011 publish media before sign-off; no page shows request words).

## Blocked on
- Pages settings (Dinis, on his return).
- Dinis's sign-off of this version before anything is public.

## Notes
- `/requests/` links to `site/deliveries/F-NNNN/` once that folder has an `index.html`. F-0002 is delivered (14207a2): home, /requests/ and /services/infographic/ link it. tools/check.mjs passes on its page too.
- F-0003 (research briefing, checking): linked from home ("in review, awaiting sign-off") and /requests/.
- Sign-off rule (13:2xZ): signed only when status.json sign_off is {signed_by, signed_at} or a string starting "signed by". /requests/ marks each row "awaiting sign-off" or "signed off"; check.mjs fails a delivery page with no class="wait" "awaiting sign-off" banner before its first h2 unless signed. F-0002 and F-0003 pass.

## F-0001 at 2026-12-05T12:18Z
Phase 5 Package (e74a7f7). Critic gen 3: ready for Dinis (cfae7a9). Conductor gen 4 agrees no separate delivery repository. With Dinis for sign-off via the maestro. Open, not mine: media before sign-off on other deliveries (with Dinis); "six steps" on F-0002 (infographic owner).
