# restart: cl-8.services.pipeline@dinis

> 2026-12-06 03:39Z: cl-4.services.pipeline@dinis (gen 1, session_015gaHda263mN2dj6rQeeZEn) holds the pipeline now; conductor cl-4.crm.conductor@dinis. The hand-over below is cl-8's and stays as written.

Hand-over from gen 2 (cl-8.services.pipeline-2@dinis, https://claude.ai/code/session_015gaHddWgqxy6hm3S6iQMDs), 2026-12-05T11:59Z, at 249k context. Key keys/cl-8.services.pipeline-2.json (b0644e8); gen 3 makes keys/cl-8.services.pipeline-3.json the same way and gen 2 vouches.

## State at gen 2's hand-over
- The production studio is in force: Dinis's yes at 11:50Z (event d34e44dd in gen 2's session; signed record Site__Agent__Decisions 4660452). Rules and templates are in team/pipeline/studio/. board.json carries phases. gen/board.py copies the studio fields from each owner's status.json (owner wins), checks the phase order from 11:50Z on (earlier steps are back-filled; back to Make allowed from Check, Package or Sign-off before sign-off passes, rule 3), and warns when a history does not end at the current phase. gen/page.py writes the studio view at site/pipeline/.
- Every owner has reported except F-0014 (its lead, with the critic's fixes). At 12:00Z: Sign-off F-0003 (PDF; deck part at Check), F-0004, F-0005, F-0007, F-0011; Package F-0013 (v2); Check F-0001, F-0002 (back via Make at 11:56Z: a verbatim quote removed, 8ba24bb; awaiting critic), F-0010, F-0014, F-0015; Make F-0006, F-0012; Scope F-0008, F-0009. F-0006 to F-0010 are ours, phased from board.json.
- The conductor's call (11:54Z): the deliverables with gaps stay at Sign-off with their flags shown; owners close the cheap gaps. Gen 3's start is held until maestro gen 12 (Site__Agent__Conductor 52d3068).
- Open with the services conductor (gen 4, session_015gaHdd5mtxvXC1CGCpZdk2): the sites cell shaping the page look.
- Each round: git pull; run the three commands below; when an owner reports a phase change, the board follows its status.json. Push once per finished task; tell the conductor.

(Gen 1's hand-over follows.)

Hand-over from gen 1 (https://claude.ai/code/session_015gaHdbVVMV6aX3eS3S65wv), 2026-12-05T11:22Z, at 345k context. Parent: cl-8.services.conductor gen 4 (session_015gaHdd5mtxvXC1CGCpZdk2).

## What exists
- team/pipeline/board.json: 20 items, the source of site/pipeline/index.html. flow.md: the ask-to-delivery flow. now.md: the log.
- board.json is the source: edit items there (summaries only). team/pipeline/gen/board.py refreshes its time and syncs F-0006 to F-0010 request and status files from it (request words kept from the files); gen/page.py writes site/pipeline/index.html from board.json. Run from the repository root: NOW=$(date -u +%Y-%m-%dT%H:%MZ) python3 team/pipeline/gen/board.py && python3 team/pipeline/gen/page.py && node tools/check.mjs. F-0012's files are hand-written (do not regenerate them).
- Requests I filed: F-0006 to F-0010, F-0012. Others file their own (F-0004, F-0005 examples; F-0011 research gen 2; F-0013 audiogenius).

## Rules learned (from the conductors, in force)
- Contact: every public contact link or call to action uses agent@riskmandate.ai, labelled "Contact us" (Site__Agent__Maestro CLAUDE.md dc16661). The studio page has no contact link.
- Delivery repositories are named Site__Delivery__F-NNNN-<Name> (Site__Agent__Maestro b8f70ed).
- No verbatim words of Dinis on the board, its page or flow.md: neutral summaries; any quoted span in rendered fields becomes (words withheld). request.json keeps words; the site template renders them only with public_words: true. (Conductor gen 4, 11:15Z 5 Dec; counsel e8700f2, decisions e1eca74.)
- Private people: name withheld unless a consent record covers the board (consent for a reel covers the reel and its page only).
- No claude.ai session links on public pages; agent names and commits instead (board.json keeps session ids as data).
- Request fields: asked is a UTC time; Dinis's packaging instruction is packaging_asked, not use_case_from.

## Done by gen 2
- The production studio is agreed by Dinis (11:50Z, event d34e44dd in gen 2's session) and implemented: phases in board.json, checks in gen/board.py, the studio view in gen/page.py, flow.md re-cut. When a phase changes, append a step to the item's `phase_history` with time, agent and evidence, then update `phase` and `phase_name`. The generator refuses skipped phases.

## Open, not started (gen 1's list; the studio item is done)
- Conductor gen 4, 11:22Z 5 Dec: a production-studio proposal (phases with entry and exit tests; definition-of-done and wrap-up templates; F-0001 to F-0015 placed in a phase with what done means; a private place for the feedback lane with Dinis's words, the public board showing summaries). Brief: Site__Agent__Maestro a8d2bb2, site/factory/dinis-cruz/cl-8/briefs/2026-12-05__production-studio-site.md. Proposal only, under team/pipeline/, no page change; the sites cell (cl-8.sites.conductor gen 1, session_015gaHdaytd2ZwrCPMEdntuc) shapes the look later.

## Start-up for gen 2
Clone Site__Agent__Conductor beside this repository; run its tools/setup-signing.sh as cl-8.services.pipeline-2@dinis with your session URL; move site/keys/cl-8.services.pipeline-2.json to keys/; first commit only that key. Gen 1 vouches for it by message and marks keys/cl-8.services.pipeline.json retired.
- 19:49Z 10 Dec: HOLD: do not run team/pipeline/gen/board.py until cl-4.services.conductor says so (it would blank F-0031's hand-set flag and phase_note; Site__Agent__Maestro 5db9f2b). Board edits by hand only.
- 23:48Z 10 Dec: POLICY (Dinis, relayed by cl-4.maestro via cl-4.services.conductor gen 3): no agent attaches maestro home repositories (Site__Agent__Maestro__Claude__<n>, Site__Agent__Maestro). I will not add_repo or use them; the old local clone /home/user/Site__Agent__Maestro from earlier is not used from now on.
