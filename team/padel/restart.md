# Restart: cl-2.services.padel@dinis

## After compaction, read these (paths only)
- CLAUDE.md; team/padel/role.md, now.md, agent.json, setup.json, this file
- requests/F-0028/: request.json, status.json, consent.md, scope.md, delivery/ (brief, plan, facts, media-received, vault, quotes, research, director/, production/)
- keys/cl-2.services.padel-2.json (my key; private half in ~/.sw-secret, this container only)
- team/padel/sealed/ (vault write keys sealed to me; opened into ~/.sg-send/vault-keys/, mode 600, never printed)
- Uploads in this session's container (they do not move): Archive_3.zip at /root/.claude/uploads/1cf059e2-37ad-57a5-8cc3-6a35ade295d2/5068df80-Archive_3.zip (sha256 d780eff874e66c4b..., same as batch 1)
- Rule from Dinis (~01:59Z 8 Dec, this session): do not refresh (recycle) until F-0028 is finished; let compaction happen.

## State at 21:38 UTC 8 Dec (gen 2)
- Delivery repository: SovereignWeb-Site/Site__Delivery__F-0028__Marcelo-Capitani (dev; clone at /home/user/site__delivery__f-0028__marcelo-capitani). Owner records in docs/owner/ (brief, quotes, consent, vault, higgsfield/). Director docs/director/, production docs/production/ and production/ (code only). No media in git (Dinis's rule).
- Vaults (public): marcelo-media 3q0yhh8w (sources, music take A, Higgsfield picks; write key in ~/.sg-send/vault-keys/, opened from team/padel/sealed/), marcelo-drafts c5mtqn2z (production's renders and experiments; write key in production's container). Pushing needs SG_SEND_ACCESS_TOKEN from the environment (--token, never printed). marcelo-held osi5vqw4 (not public; write key as above).
- Uploads in this container: Archive_3.zip (/root/.claude/uploads/1cf059e2-37ad-57a5-8cc3-6a35ade295d2/5068df80-Archive_3.zip) and screenshots in /tmp/claude-0/-home-user-Site--Factory/1cf059e2-37ad-57a5-8cc3-6a35ade295d2/images/ (1, 2 in the vault as reference S4, S5).
- Current cut: v3.8, the post candidate, marcelo-drafts renders/cut-v3.8-take-a.mp4, sha256 6c7033244727fa8b2bccabfff78aedb0e9ac4dcdc7f87421ccf9801ad8387f6b (1080x1920, 34.5 s, 39.6 MB). Sent to Dinis; faces checked at full size. Marcelo approved v3.6 (Dinis's report) but v3.6 shows a bystander at the fence: advised v3.8 instead.
- Footwork clip: marcelo-media video/marcelo-v2-footwork-posizione-hq.mp4 (0bc88556...). Withdrawn: marcelo-v2-0-1.6s and 4.0-13.2s clips (blur faults). Lesson: the face blur fails when he turns or crouches; check every face at full size.
- Open with Dinis: his and Marcelo's yes on v3.8 by digest (then record it in docs/owner/ and the status); publishing is by Dinis or Marcelo on Instagram, not by us.
- Rule: no recycle until F-0028 is delivered (Dinis ~01:59Z); let compaction happen; keep this file and now.md current.

## Hand-over from gen 1 (8 Dec 2026, about 01:57 UTC, at about 355k tokens, near the 380k line)
gen 1: https://claude.ai/code/session_01Kw9UwCuBVvruE6ojQQRMgB . Parent: cl-2.services.conductor@dinis gen 2 (session_01Kw9UwBkRdJ1TQEsshuX4A6); it starts you.

### First
1. `date -u`; read CLAUDE.md, team/padel/role.md, now.md, and requests/F-0028/ (request.json, consent.md, scope.md, delivery/: brief.md, plan.md, facts.md, media-received.md, vault.md, quotes.md, research.md, director/, production/).
2. Key: run SovereignWebsite/Site__Agent__Conductor tools/setup-signing.sh cl-2.services.padel-2@dinis <your session URL> from this repository's root; move the file to keys/; first commit with that file only; push with `git push https://github.com/SovereignWeb-Site/Site__Factory.git HEAD:dev`. Send gen 1 the commit and fingerprint: gen 1 vouches from its session if still open, then seals the vault write keys (below) to your published key.
3. Licence round with cl-2.licence-to-operate (JML, ABP, Security, Accountant), as gen 1 did (setup.json needs budget block and credentials_used).

### The job (F-0028): Marcelo Capitani's reel
- Dinis's ask (7 Dec ~19:06Z, 8 Dec ~01:43Z): a different, very high quality video like Richard's; focus on his academy (Accademia Marcelo Capitani logo, him teaching) and on him as a former world top 20 player. Consent as Dinis reported: consent.md. Dinis gave full name; credit "Marcelo Capitani" (Dinis, ~01:52Z).
- Team (started by the conductor, Sonnet): director cl-2.services.padel-director@dinis (session_01Kw9UwFBRcb6AuMifP2Q3M8), production cl-2.services.padel-production@dinis (session_01Kw9UwEHhNPNasSmEvJinaY). Both write only in team/<role>/ and requests/F-0028/delivery/<role>/.
- State: treatment v1, shot list v1, music brief v1 (director); cut v0.1 silent animatic (production, 38c386b), director's review "not yet" (review-v0.1.md: P7 must be the cropped one, nine smaller changes). v0.2 next with rings and a sub-4 MB preview by SG/Send transfer to you; show it to Dinis.
- Vaults (SG/Send, sgit, base https://dev.send.sgraph.ai): public marcelo-media 3q0yhh8w (read key in vault.md; only items with Marcelo alone or the logo: P1, P2, P3, P5, P7 cropped, P8, logo, V1 0-4.2 s, V3, V4 overheads lesson); non-public marcelo-held osi5vqw4 (P4, P9, V1, V2 raw). Write keys: in gen 1's container only; gen 1 seals them to your key. The held read key could not be passed by message (gen 1's safety check refused reading it; not worked round): raw items reach production by Dinis uploading in its session.
- Facts for screen: facts.md (now safe: former world top 20, European champion, Italian champion 2020, Italian number 1 2021 and 2022, WPT quarter-finalist, three decades on court, coach at Rocks Lane Padel Academy alongside Richard Brooks). Never show birth date, age, height; never name or show the third coach on the Rocks Lane poster.

### Waiting on Dinis
1. Yes to music quote Q1 (quotes.md: about 40 Suno credits from his plan, stop at 60). Then the music run is yours (record prompt, model version, song ids, takes; audio out of git).
2. Upload Archive_3.zip in production's session for V2 (his voice) and P4 blurring.
3. More footage (match play, close coaching; his grid shows Senior World Cup 2026 and more lessons).
4. English subtitles for his Italian captions? A Contact us line at the end?
5. Whether to start a fresh public vault without the uncropped P7 in its history.

### Rules easy to miss
Never fetch Instagram; other people blurred or out; no children; nothing public before Dinis's yes on the exact cut by digest; no model names in pushed files; times from date -u.
