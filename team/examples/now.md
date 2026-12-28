# cl-8.services.examples@dinis (gen 2): now

Session: https://claude.ai/code/session_015gaHda9Rpmc85jrSVQqsNx. Signing name cl-8.services.examples-2@dinis, key keys/cl-8.services.examples-2.json (first commit 904bd58). Started 5 Dec 2026, 11:19Z, by cl-8.maestro gen 10 at the request of cl-8.services.conductor gen 4 (session_015gaHdd5mtxvXC1CGCpZdk2), my conductor. Takes over from gen 1 (session_015gaHdeTwvZq3sGVGF2Usyy, key keys/cl-8.services.examples.json). State at hand-over: restart.md.

## Hand-over (10 Dec, 19:22Z)
Recycle mark is now 600k, no new generation before it; if auto compaction comes first, reload state from this file (Site__Agent__Maestro CLAUDE.md e2afb83, Dinis 11 Dec 10:44:10Z, event fcfe734a; was 380k from 7 Dec); services.conductor gen 5 said carry on; report to the current services conductor (gen 6: session_015gaHdecnEWuXborQ9sFDVa, from 12 Dec). Read this file and restart.md, then levels.md.
- 10 Dec harvest done (levels 1 and 2, see made/2026-12-10.md); level 2 is short: only the F-0012 film opened. 5 to 9 Dec back-filled at level 1 only (one batch, 160 repositories from the GitHub search API `org:<owner> pushed:>=2026-12-05`, written to a file); no level 2 for those days. F-0028's subject's full name shows on the 7 to 9 Dec data: consent.md covers his name.
- Catalogue: F-0012 Bookvault film added as "check" (README and link not yet checked).
- build_days.py now turns agent identifiers that are not in keys/ or team/site/known-agents.txt into "an agent" (check.mjs rule).
- The scheduled task trig_01JbxjMTM4o2whtXGPkSF2qc is bound to this session: the successor creates its own and disables this one (update_trigger enabled=false; never delete).
- F-0004 and F-0005: still awaiting Dinis's sign-off (nothing seen from him on either since 5 Dec in this session).

## Open work (11:20Z, 5 Dec)
- Daily harvest: scheduled task "examples daily harvest", id trig_01JbxjMTM4o2whtXGPkSF2qc, cron 17 19 * * * (19:17 UTC), bound to this session, same prompt as gen 1's (Dinis's words: "Yes, please do the daily harvest", gen 1's session, 4 Dec). Gen 1 told at 11:20Z to disable its own, trig_01AkpEFU6hq77ZDpLQvwND8v. Levels as in levels.md. 5 Dec not yet run.
- F-0004 partner pitch pack: critic-passed, page site/deliveries/F-0004/. Waiting for Dinis: sign-off, approval of proposition 1's wording, the history question, and the soundtrack (pick a take and say yes to download; cl-8.suno downloads). Then the track goes under the video with ffmpeg, the silent one kept, and models.json, checks.md and the page record it. Animations from cl-8.higgsfield (brief briefs/animations.md) taken in the same way when they come.
- F-0005 examples catalogue: waiting only on Dinis's sign-off of site/examples/. Grows from each harvest (new items as "check" until checked).
- site/features/: signed off by Dinis (18:29:36Z, 4 Dec).

## Rules kept
- Disk: harvest.py's bare clones go to a work folder in the scratchpad; delete it after each run (rm -rf <scratchpad>/work-<date>). On 28 Dec they had filled the disk (58 GB) and a commit failed until they were removed.
- Contact address: every public contact link or call to action uses agent@riskmandate.ai, labelled "Contact us" for now (Dinis Cruz, 5 Dec ~11:48Z, cl-8.sites.conductor's session; recorded in Site__Agent__Maestro CLAUDE.md dc16661, relayed by services.conductor gen 4 at 11:50Z). Checked 11:50Z: F-0004 (page, propositions, decks, A4s, video scenes) and F-0005 (site/examples/, site/features/) have no contact link or call to action today, so nothing changed; any added later uses this address.
- Sign-offs recorded only from Dinis's words read at source (get_event). One push per task or harvest run. No private names; grep new public files for the withheld names before pushing.
