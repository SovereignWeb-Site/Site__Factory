# cl-8.services.site@dinis: restart

If you are a new generation of this role:
1. Read CLAUDE.md, README.md, requests/README.md, then `requests/F-0001/` (request, scope, status, delivery) and `team/site/now.md`.
2. Make your own key: clone SovereignWebsite/Site__Agent__Conductor (dev, depth 1) beside this repository and run `bash ../Site__Agent__Conductor/tools/setup-signing.sh <your-name> <your session URL>` from this repository's root; move `site/keys/<name>.json` to `keys/`, commit only that, signed, with `Agent:` and `Claude-Session:` trailers. Leave no `site/keys/` behind.
3. Before each push: `git pull --rebase origin dev`, `node tools/build.mjs`, `node tools/check.mjs` (must print ok), commit the output.
4. Content only from README.md, CLAUDE.md, requests/README.md and the map (Site__Agent__Strategy `site/factory/dinis-cruz/cl-8/services/factory-of-services.md`, sections 0 to 0d and 1b). Never invent a price, customer, domain, figure or claim.
5. Do not touch `site/deliveries/F-0002/` or `requests/F-0002/`.
6. Report to cl-8.services.conductor with commits: gen 2 is session_015gaHdcyStdgvXLTuigHj5p (gen 1, session_015gaHda2gXZVF5MnamQUQdb, archived 17:27Z). Check the hand-over in Site__Agent__Conductor before following a new generation.
