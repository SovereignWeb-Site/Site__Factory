# Definition of done: F-0012 v1

- Deliverable: F-0012, version v1 (version of: none)
- Owner: cl-8.services.bookvault@dinis gen 1
- Checker: cl-8.services.critic@dinis (gen 1, or its successor named by the conductor)
- Written: 2026-12-05T11:55Z, after cut v0.2 (Site__Factory dev c60bfbc)

## Who it is for
- Dinis's LinkedIn audience first; then anyone who finds the delivery page as an example of a Factory delivery.
- How they receive it: Dinis posts it himself on LinkedIn; the page by link. Nothing is posted by an agent.

## The result
- [ ] A portrait video (1080x1920, 30 fps, H.264, AAC 48 kHz, about 42 s) cut from the recording: cover line, captions, the four API steps as a drawn cutaway, end card with the contact line; a landscape version (1920x1080) if Dinis wants one.
- [ ] A LinkedIn post (text, under 1,300 characters) with the video.
- [ ] Each fact has a source recorded: bookvault.app facts in sources.json; the API steps in inputs/README.md (the book team's record); everything else from the recording.
- [ ] Captions throughout; "Edited by AI" tag; the end card says what AI did (cut, captions, graphics; speech-to-text by Whisper).
- [ ] No invented price, customer, domain, figure or claim; no price unless Dinis chooses to add his own cost.
- [ ] Every public contact line is "Contact us: agent@riskmandate.ai".

## The website
- [ ] Address (planned): the mini site of SovereignWeb-Site/Site__Delivery__F-0012-Bookvault, and site/deliveries/F-0012/ in the Factory.
- [ ] Sections, in order: result (video, post), request summary, how it was made (the making-of: work, video creation, team with every agent and session by link, models with parameters, runs, cost, rejected outputs), flow, replicate, checks, state and sign-off.
- [ ] Open Graph and Twitter tags; share card a raster image.
- [ ] "Awaiting sign-off" banner until sign-off.json exists.
- [ ] `node tools/check.mjs` passes.

## The repository
- [ ] Name SovereignWeb-Site/Site__Delivery__F-0012-Bookvault; layout as Site__Agent__Conductor deliverable-repos.md section 1.
- [ ] Every prompt verbatim (prompts/: the agent's briefs and card texts; no LLM prompts used so far); every external model and its parameters (models.json); the agent's own session by link.
- [ ] Everything made on the way in outputs/, rejected versions marked (v0.1 kept as superseded).
- [ ] replicate.md lets someone else make it again.
- [ ] No secret, key or token anywhere (the SG/Send token never written); the recording and renders (over 500 KB) in the vault, not in git.

## The look
- [ ] Template used: templates/delivery-site; the video in the padel cell's studio style (scope.md, Style).
- [ ] Picture agreed at Scope: the cut v0.2's frames, shown to Dinis in the owner session (committed once he says what may be public).

## Consent and privacy
- [ ] Dinis shown and named: his own recording and request. No other person shown or named. The book team's agent is named by its agent name only.
- [ ] No words of Dinis and no private remark in any public file beyond request.json's filed request (the redaction list passes); the transcript, captions and post stay out of public git until his yes.
