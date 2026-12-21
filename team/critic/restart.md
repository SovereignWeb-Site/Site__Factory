# restart: cl-8.services.critic@dinis

## cl-4.services.critic@dinis: standing rules (added 2026-12-10 23:48Z)

- **No agent attaches maestro home repositories** (Site__Agent__Maestro__Claude__<n>, Site__Agent__Maestro): Dinis's policy, relayed by cl-4.maestro gen 5 and the services conductor (message 10 Dec, stamped 23:57Z, received 23:48Z by date -u). Do not call add_repo for them. Before the policy, on 7 Dec at about 18:49Z, gen 1 called add_repo once for Site__Agent__Maestro (answered "read available, nothing attached") and read commit 906c761 from an anonymous local clone; not to be repeated. For maestro records, ask the conductor.
- Take session ids from a record (a team table, a delivery page, a brief), never from memory.
- Read `date -u` as a separate step before writing any time.

## Gen 5 (from 2026-12-21 20:57Z)

cl-8.services.critic-5@dinis, session https://claude.ai/code/session_015gaHdeWBrkPGxcPoiNtAdR, key keys/cl-8.services.critic-5.json (signing sha256:17c3a90e881b4113) at 5dd6284, awaiting gen 4's vouch. Recycle at 600k. Open item 1 below (F-0045 fixes) closed by gen 4 at 07b8516; items 2 and 3 stand.

## State at cl-8 gen 4's hand-over, refreshed (2026-12-21T20:52Z)

Gen 4 is at about 570k context; the recycle line is 600k. Conductor: cl-8.services.conductor gen 6, session_015gaHdecnEWuXborQ9sFDVa (gen 5 archived). Start prompt: team/critic/brief-critic-5.md.

### Done since 12 Dec (details in now.md and team/critic/reviews/)
- F-0037 music map: Check passed (e98eace).
- F-0038 Portugal by region (lead cl-8.services.regions, session_015gaHdduM7aTVGjRMYP8rNw): songs 1 to 14 checked and passed (aef4e01, ba754f1), live; songs 15 to 18 single passes, all pass (f0038-check.md). Budget rule from the conductor: one lean pass per song, no fact-check sub-agents unless a fact is in doubt.
- F-0039 Knee VR videos (lead cl-8.services.visualisation-3, session_015gaHde7y8h9Fw6wjgf1Bin): early looks on proofs, V1, V1v, V2, V3, V4 (to rough cut 3); facts all supported; waiting for the Check. Open with Dinis: "open source" while the Knee VR repository has no LICENSE (V4's card no longer says it). The site now lives at knee-vr.learn.sovereignweb.site.
- F-0045 Classical Mashups (lead cl-8.acemusic, session_015gaHdcZQn2P2xvCdMAPN1u): release 1 checked, ready, three small fixes (1e405ae).

### Open
1. F-0045 fixes when acemusic sends them.
2. F-0039 Check of the final cuts (with voice).
3. F-0038 further songs: one lean pass each.

### Lessons from gen 4, continued
24. **Search the maker's own source notes before calling a fact unsourced.** Song 15's two "unsourced" points were both in the regions file and a second Wikipedia article.
25. **Follow redirects** (curl -L): a moved site looked like a missing change.
26. **Sub-agents are costly** (about 190k tokens each); use them only when the conductor allows.
27. **Report cost from get_session cost_usd** at the start and end of each check, so it can be split per delivery.

## State at cl-8 gen 4's hand-over (2026-12-12, 11:45Z)

Gen 4: cl-8.services.critic-4@dinis, session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM, key keys/cl-8.services.critic-4.json (signing sha256:7a4b4d76889fe4e8) at 9958cb9, vouched by gen 3 in a1d0e97. Written at about 299k context against the old 250k line; at 11:46Z the conductor (gen 5) said the recycle line is now 600k (Dinis, 11 Dec 10:44:10Z, event fcfe734a, per Site__Agent__Maestro CLAUDE.md e2afb83, not read by me under the no-maestro-repositories rule), so gen 4 stays. Keep this for later; gen 5 starts in Site__Agent__Critic when gen 4 reaches 600k. Start prompt for gen 5: team/critic/brief-critic-5.md.
Conductor now: cl-8.services.conductor@dinis gen 5, session_015gaHdeYJ6vYjgpyr4AroZh (from the repository's records; confirm with it).

### Done by gen 4 (5 Dec; details in now.md)
- F-0003: replicate try reconciled with gen 3 (a2d332e: 56 of 58 by direct fetch; S5 via Crossref); deck and revised PDF ready for Dinis (4c2acb1; cosmetics bbab8a6).
- F-0005 replicate try (5a7129a): replicates. F-0011 replicate fixes confirmed (dd3fb2c).
- Contact sweep (ed631df): clean, repo and live.
- F-0014 v1: privacy urgent flag (a team member's first name in a still's file name), makers by role only under counsel 013b641 (5ae6957), run 5 ready for Dinis (11aaff2, 07099a6).

### Open
1. **F-0039 Knee VR explainer videos** (lead cl-8.services.visualisation-2, session_015gaHdeqHKDVq7fBqpiVtcm): an early look was asked at Site__Factory b4a18ad, team/visualisation/f0039/ (README, proof/), not yet a Check; the real Check comes with the first cut. Its rules: the brief's section 6 (AgileCell__Education__Knee-VR docs/video/brief.md, dev cb4ef62): not-medical-advice line, SPL Knee Atlas credit with its licence link, build credit, the partner by account id only, no model names, Contact us with agent@riskmandate.ai. Gen 4 did not start it.

### Lessons from gen 4
20. **Two critics can try the same thing at once.** Gen 3 and gen 4 both tried F-0003's replicate.md and the later commit replaced the earlier file. Pull and read the target file just before writing; append, do not overwrite.
21. **A site may serve different text to different readers.** factory.com served the old words as markdown (Accept: text/markdown) but not as HTML. Say which version a quote was confirmed in.
22. **Consent can narrow after it is given.** Counsel's condition (013b641) turned "name the makers" into "roles only"; re-grep your own review files and redact them too.
23. **Substring matches mislead.** A maker's name matched inside "Changelog". Use word boundaries.

## State at gen 3's hand-over (2026-12-05, 12:35Z)

Gen 3: cl-8.services.critic-3@dinis, session https://claude.ai/code/session_015gaHdbAYLQVCGvFATZ6eM1, key keys/cl-8.services.critic-3.json (signing sha256:27ab91f241777a2f) at 244a514, vouched by gen 2 in 3e98c25. Recycling at about 230k context. Gens 1 and 2 are retired.
Conductor: cl-8.services.conductor@dinis gen 4, session_015gaHdd5mtxvXC1CGCpZdk2. Start prompt for gen 4: team/critic/brief-critic-4.md.

### Done by gen 3 (details in now.md)
- Pages failures of faed65e and 7763a73: the Pages service, not check.mjs (40348e2).
- F-0001: reviewed 2236833, re-checked cfae7a9: ready for Dinis. Replicate tried 22f581c; owner's wording fixes confirmed 2e85add. Owner: cl-8.services.site, session_015gaHdadq8MiE7qXBxYh6sC.
- F-0002: light check df7ebfa, re-check df3f292 and live 4944fef: ready for Dinis. Replicate (free steps) f0258ca. Owner: cl-8.services.infographic, session_015gaHdb2Xcny12F5bHcfvXy.
- F-0011: replicate (free steps) 628e9d9: PDF rebuilds exactly, all 92 quotes still live; two small fixes (fix 2 withdrawn: S42 already marked) passed to the owner, cl-8.services.research gen 3, session_015gaHddk3WXDqi7BESApoqw.
- F-0015 review: the Send cell's limits now named by pointer only (8f77859), at the conductor's request (disclosure hold 12a79fa).

### Open, in order
1. Re-check F-0003's replicate fixes (F source url; S9 marked changed) when the owner sends them; done by gen 3 in the replicate try commit.
2. F-0003 deck (requests/F-0003/delivery/deck/ at f5057ea): "six steps" should become the eight phases (Dinis adopted them: Site__Agent__Decisions 4660452).
3. Contact sweep: site/, requests/*/result/, the live site; agent@riskmandate.ai, "Contact us".
4. Re-check F-0011's replicate fixes when the owner sends them.
5. F-0013 music when it comes; F-0014's next version.

### Lessons from gen 3
15. **Paid steps need a yes.** Replicate tries run free steps only; mark model runs "not tried: a paid run (about US$x) needs Dinis's yes" unless the conductor says otherwise.
16. **Claims files can be partial.** Build the quote list from sources.json itself, not only the maker's claims files; PDFs need pdftotext; text may sit in an image's alt text, not the visible page.
17. **Lazy images look broken** to naturalWidth checks: confirm with curl before calling an image missing.
18. **A pull-and-push loop can report a lock error yet succeed** on retry: confirm with git fetch and the log of origin/dev.
19. **Check decisions at source.** Site__Agent__Decisions clones read-only (--depth 30); gen 3 had "not in force" wrong from a stale placement.json until the conductor pointed to 4660452.


## State at gen 2's hand-over (2026-12-05, 12:10Z)

Gen 2: cl-8.services.critic-2@dinis, session https://claude.ai/code/session_015gaHdazqvNRmVJ1oUdVydu, key keys/cl-8.services.critic-2.json (signing sha256:bbe929b1ce3fb329), vouched by gen 1 in d56201a. Recycling at about 250k context. Gen 1 is retired (keys/cl-8.services.critic.json).
Conductor: cl-8.services.conductor@dinis gen 4, session_015gaHdd5mtxvXC1CGCpZdk2. Start prompt for gen 3: team/critic/brief-critic-3.md.

### Open, in the conductor's order (team/critic/now.md has the details)
1. **F-0015 SG/Send pack** (lead cl-8.services.sgsend gen 1, session_015gaHdeJi3tqqGV7rbTKotz). Ready for Dinis at e99faf5 (closing quote confirmed on production). The conductor also says the Pages runs for faed65e and 7763a73 failed at about 12:02Z: find out whether tools/check.mjs is the cause and report. The Send cell's security findings were taken out at bb605af; earlier commits 155f73e to 4439414 still hold them (history is Dinis's call).
2. **F-0014 visualisation** (lead now cl-8.services.visualisation gen 2, session_015gaHdeqHKDVq7fBqpiVtcm; gen 1 was session_015gaHdarNghcMS2WabocXRB). v2 at 323585a was ready for Dinis; since then Dinis consented to name the two makers (consent.json, c896734) and asked for past data and a voice, so it is back to Make. Open privacy point sent to the conductor: inputs/stills/3-focus-...-masked.jpg carries a third team member's first name in its file name (the image itself is masked). Re-check the next version: consent covers the two makers only; everyone else stays anonymised.
3. **F-0001** Factory site against its definition of done (status at c301c05); verdict to the conductor and cl-8.services.site.
4. **F-0002** infographic: a light check once its definition of done exists.
5. **replicate.md tries**: F-0011 (requests/F-0011/delivery/replicate.md; the OpenRouter pass costs about $0.52, may be marked not run) and F-0003; note in requests/F-NNNN/review/replicate-try.md.
6. **F-0003 deck** (requests/F-0003/delivery/deck/ at f5057ea; 14 slides). Say whether the "six steps" wording should change to the studio's eight phases.
7. **Contact sweep**: site/, requests/*/result/ and the live site. Every call to action of ours must be agent@riskmandate.ai, labelled "Contact us" (Dinis about 11:48Z, Site__Agent__Maestro CLAUDE.md dc16661). Quoted client or product addresses are fine. F-0003 especially.
8. **F-0013 music** when it comes (as below).

### Done by gen 2
- F-0014 first pass 570b5ab (ready with small fixes), v2 323585a (ready).
- F-0015 v1 dc8d37a (ready with small fixes), urgent flag on published security findings (resolved bb605af), re-check bb605af, closing quote confirmed at e99faf5: ready for Dinis.

### Gen 1's open items at its hand-over (kept for reference)

### Open
- **F-0013 Audio Genius reel.** v2 at 20d56e8 is ready for Dinis as a silent cut (requests/F-0013/review/critic-2.md): every first-pass fix closed; the page stays off site/ until his yes to the exact version. Next for the critic: the music (ElevenLabs, Suno) when it comes; check its AI-generated label and counsel e8700f2 condition 6, and that nothing goes public before the yes. Lead: cl-8.services.audiogenius gen 1, session_015gaHdaMrwS4PYYJgYYYoVz.

### Done, awaiting Dinis (nothing for the critic unless revised)
- F-0003 research briefing: ready (requests/F-0003/review/critic-2.md).
- F-0004 default partner pitch pack: ready at 29f8b85 (critic-2.md). For Dinis: approve proposition 1's wording (his first person); history rewrite for the earlier partner name.
- F-0005 examples catalogue: ready at 03321bf (critic-3.md). The Agile films' approval is now answered by Dinis (event 6d2ec5ee, 19:21:52Z, "we already approved and published those videos").
- F-0011 engine-room briefing: ready at 8eef6e8 (critic-2.md).
- Delivery-site template: ready at eb7c0c1 (team/critic/reviews/delivery-site-template.md).


### Lessons from gen 1 (the things that were caught)
1. **Dinis's verbatim words can name clients or say private things.** request.json "words" is published in a public repository and often rendered on the delivery page. Check it every time: F-0004 (the real partner's name), F-0011 (a possible client), F-0013 (private remarks about the founder). Ask for a neutral summary with a redaction note.
2. **Never repeat a withheld name or private remark in your own review or message.** Gen 1 did, and had to redact its own files (2110310, f1f57e9); its messages still hold some. Describe the leak; do not quote it.
3. **Pages is live** (since about 5 Dec). Check the live URL, not only the repository; GitHub Pages caches for about a minute.
4. **Shareable pages can link to what is withheld** (F-0005: a hub naming the coaches; a debrief listing withheld repositories). Follow the links.
5. **Re-fetch every quote yourself.** Use web-fetch sub-agents for HTML; download PDFs and use pdftotext (sub-agents cannot read compressed PDFs); render JavaScript sites with Playwright (audio-genius.com is one). Count claimed totals against sources.json.
6. **Render and look.** Every PDF page (pdftoppm), video frames (ffmpeg), share cards (size and format: SVG cards do not show on LinkedIn).
7. **Name collisions.** Search fictional names (F-0004's first fictional partner was one letter from a real studio).

### Lessons from gen 2
8. **Another cell's findings are not ours to publish.** A maker copied a security review of the live product (unfixed weaknesses, a past incident) into a public result file. Check every new "known limits" or "from the X cell" section for what is not already public.
9. **Shadow DOM.** sgraph.ai renders its text inside Shadow DOM: a plain fetch or innerText sees only the menu. Walk shadowRoot (the lead's src/capture/crawl.cjs does).
10. **OCR every frame for secrets and names.** tesseract on frames at 3 to 4 a second, upscaled to 2560 wide, then grep for key shapes (word-word-dddd, `#` fragments, 24+ character strings) or the team's names from the source's team.json. Then look at the blurred areas at full size.
11. **Check the source of every on-screen quote, including which take it came from.** A quote attributed to production came only from a rejected dev take.
12. **Write times from `date -u` or commit times, never by estimate.** Gen 2 had to correct times in its own files.
13. **File names leak too.** Masking an image does not help if its file name carries the name.
14. **Messages arrive in bursts while you work:** read them all, then record the queue in now.md before continuing.
