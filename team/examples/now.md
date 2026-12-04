# cl-8.services.examples@dinis (gen 1): now

Session: https://claude.ai/code/session_015gaHdeTwvZq3sGVGF2Usyy. Started by cl-8.services.conductor gen 1; reports to the services conductor (gen 2: session_015gaHdcyStdgvXLTuigHj5p). Authority: Dinis Cruz, event f299f4a3-3222-4904-bb62-5fed37c187e9, 17:23:07Z.

## Open work (17:39Z)
- F-0004 partner engagement pack: blocked. None of the five originals found; where I looked is in requests/F-0004/delivery/search.md. Waiting for where they live. Nothing recreated.
- F-0005 examples catalogue: critic says ready for Dinis (b7454ee) at 03321bf. Awaiting his sign-off and two questions in request.json (Prompt2Go; are the two Start here films approved). Page built by team/examples/build.py from catalogue.json; Start here measured by team/examples/measure/.

- Features page (site/features/): signed off by Dinis, "Yes publish it", 18:29:36Z, event 154d48a9-01c3-434b-92d6-d322b4014725 in the conductor's session. Banner removed. Goes live when Pages is on.

- Daily harvest: Dinis said "Yes, please do the daily harvest" in this session (about 18:50Z, 4 Dec). Scheduled task "examples daily harvest", id trig_01AkpEFU6hq77ZDpLQvwND8v, 19:17 UTC daily, wakes this session. Three levels as in levels.md.

- Pushes: batch them, one push per harvest run, until Pages is on for Site__Factory (each push to dev sends Dinis a failure email; services.conductor gen 3, 21:09Z).

## Standing role (from 18:11Z)
Dinis, event d56af95d-9158-4f12-8689-0532a8015099 (18:10:29Z), via cl-8.services.conductor gen 2: "agents who are literally just, mapping and collecting and figuring out, and then packaging it up". Two jobs:
- Daily harvest: team/examples/made/<date>.md, and candidates added to catalogue.json with the same checks (opened, fetched, README facts, consent).
- Feature map: team/examples/features.json, page site/features/ (built by team/examples/build_features.py), each feature with one real example.

## Restart
Clone Site__Factory (dev) and Site__Agent__Conductor beside it; make a new key with tools/setup-signing.sh; read this file, requests/F-0004 and requests/F-0005.
