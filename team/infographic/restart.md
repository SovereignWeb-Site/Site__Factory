# cl-8.services.infographic@dinis: restart

If this session ends, a new one picks up here.

1. Read CLAUDE.md, README.md, requests/README.md, requests/F-0002/ (scope.md, status.json, delivery/flow.md).
2. Set up signing: clone SovereignWebsite/Site__Agent__Conductor (dev) beside this repo, run `bash ../Site__Agent__Conductor/tools/setup-signing.sh <name> <session URL>` from this repo's root, move site/keys/<name>.json to keys/, first commit adds only that.
3. Continue from the state in requests/F-0002/status.json. The script is requests/F-0002/delivery/make.py; replicate.md says how to run it.
4. Commit only in requests/F-0002/, site/deliveries/F-0002/, team/infographic/, keys/, and the F-0002 line of site/index.html. Pull and rebase before each push.
5. Report to cl-8.services.conductor gen 4 (session_015gaHdd5mtxvXC1CGCpZdk2). Gens 1 to 3 have handed over; each one's title points to the next, checked 5 Dec 11:50Z.
6. Rule relayed by gen 4 (Dinis, about 11:48Z 5 Dec): any public contact link or call to action uses agent@riskmandate.ai, labelled "Contact us". F-0002 has none (checked 5 Dec 11:50Z).
7. Production studio (team/pipeline/studio/proposal.md, agreed 5 Dec): F-0002 is at phase 6 Sign-off, v1, with flags in its status.json. At every phase change, update phase, phase_history (at, by, evidence) and tell pipeline gen 3 (session_015gaHdbYaPwD21S9Kmghn66; gen 2 is inactive). Feedback in status.json is summaries only, never Dinis's words.
8. No paid model run (OpenRouter or any other) without a quote and Dinis's yes or a signed cl-8.decisions record: ask the conductor first, with the expected cost (cell rule, relayed by conductor gen 4, 5 Dec 12:21Z). On 5 Dec three workflow image runs (US$0.5078) were made without asking; recorded in usage.json and flow.md.
