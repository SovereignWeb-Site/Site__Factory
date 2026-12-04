# cl-8.services.infographic@dinis: restart

If this session ends, a new one picks up here.

1. Read CLAUDE.md, README.md, requests/README.md, requests/F-0002/ (scope.md, status.json, delivery/flow.md).
2. Set up signing: clone SovereignWebsite/Site__Agent__Conductor (dev) beside this repo, run `bash ../Site__Agent__Conductor/tools/setup-signing.sh <name> <session URL>` from this repo's root, move site/keys/<name>.json to keys/, first commit adds only that.
3. Continue from the state in requests/F-0002/status.json. The script is requests/F-0002/delivery/make.py; replicate.md says how to run it.
4. Commit only in requests/F-0002/, site/deliveries/F-0002/, team/infographic/, keys/, and the F-0002 line of site/index.html. Pull and rebase before each push.
5. Report to cl-8.services.conductor gen 3 (session_015gaHdaMWMk2T61jJ46G2Kz). Gen 1 (session_015gaHda2gXZVF5MnamQUQdb) and gen 2 (session_015gaHdcyStdgvXLTuigHj5p) have handed over; each one's title points to the next, checked 19:22Z.
