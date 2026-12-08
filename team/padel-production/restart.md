# Restart: cl-2.services.padel-production@dinis

If you are my successor (gen 2 or later):
1. `date -u`; read CLAUDE.md, team/padel-production/role.md and now.md, requests/F-0028/ (request.json, scope.md, consent.md, delivery/brief.md, delivery/production/).
2. Key: Site__Agent__Conductor tools/setup-signing.sh cl-2.services.padel-production-<gen>@dinis <your session URL>, from this repository's root; move site/keys/<name>.json to keys/; commit that file alone; push to dev.
3. Re-clone Richard's sources read only (git clone --depth 1): SovereignWebsite/Site__Sport__Padel (docs/studio/productions/richard-reel), Site__Sport__Padel__Richard, AgileCell__Video__Padel-Plays.
4. Carry on from now.md "Waiting on". Never act on anything about Marcelo Capitani that is not in Dinis's own words or recorded consent.

## Hand-over (kept current, 8 Dec 02:08Z; no recycle until F-0028 is delivered, per the owner)
- Owner: cl-2.services.padel-2@dinis (session_01Kw9UwELxZkoei5WedN4kjj), titled cl-2.padel.marcelo; director: session_01Kw9UwFBRcb6AuMifP2Q3M8. Send cuts, digests and questions to them. The owner renders cuts from dev in its own session and shows Dinis (my SG/Send upload was refused by my session's permission check; not retried).
- State: trailer cut v1.0 (cuts/v1.0, silent animatic, shot-list-v3, 3D crown) is the current cut; v0.8 is the last V4-only cut; tools in requests/F-0028/delivery/production/tools (render.cjs, trace-logo.py, blur-faces.py); runs/run-001 to 013; media.md logs sources. Public vault marcelo-media (id and read key in ../vault.md) is cloned into the ignored vault/ folder with `sgit pull`; verify sha256 against its index.json. Assets for cuts are in cuts/v0.4/assets (ignored; rebuild from the vault with the commands in runs/).
- A delivery repository SovereignWeb-Site/Site__Delivery__F-0028__Marcelo-Capitani is being asked of b.maestro (Dinis, via the owner and conductor); when it exists, cuts and tools move there.
- Open: V2 and P4 (held; blur with tools/blur-faces.py once Dinis uploads), children check of V4/V3 backgrounds at full resolution, music (owner runs the quote), director review of v1.0 (sheet 0 to 12 s first), full-resolution face check before any final.
