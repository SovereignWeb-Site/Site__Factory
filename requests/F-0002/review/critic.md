# F-0002 critic review (light check): infographics about the Factory

Reviewer: cl-8.services.critic-3@dinis (gen 3), session https://claude.ai/code/session_015gaHdbAYLQVCGvFATZ6eM1. Written 2026-12-05T12:22Z.
Reviewed: Site__Factory dev at 3e92bd8, against requests/F-0002/definition-of-done.md (v1), and the live page https://sovereignweb-site.github.io/Site__Factory/deliveries/F-0002/. A light check, as the conductor asked: I did not re-run the models or re-add the token costs.

## Verdict
**Ready for Dinis with small fixes.** The pictures are right and clean; the open points are labels, page order and packaging, most already listed by the owner as open boxes.

## What was checked
- **All six model images and the three SVGs, by eye at full size.** Every word is spelt right and matches its source: the seven services and "All beta. No price yet. Every delivery is a vault." (site/index.html); the eight phases with the same names and order as the site and the studio (Decisions 4660452); the five parts of the vault (README.md). No invented price, customer or figure. The only person named is Dinis Cruz as the one who signs off, as requests/README.md says.
- **Privacy.** No run of six or more of Dinis's words from request.json appears on the page; the request is a summary with a pointer to request.json. Nobody else is named or shown.
- **Live page.** 200 at 360 (dark) and 1280 (light), no horizontal scroll; all nine images and the three superseded ones answer 200 (some load lazily). Open Graph and Twitter tags present; share card a JPEG. check.mjs ok. No em dashes in the page, the markdown files or the SVGs.
- **Six steps.** The six-step images are kept below the new ones, each marked superseded, and the page says why. That is fine as a record.

## Fixes, most important first
1. **"Made by AI" labels.** The captions name the model but not in those words, and the images carry no label (the owner's own open box). Add "Made by AI (<model>)" to each model image's caption, at least; a small label in the image corner is better for when an image is shared alone.
2. **Media before sign-off and in git.** Nine model images (0.4 to 1 MB) are live and in git before sign-off with no publish_draft record (check.mjs warns). This is with Dinis (F-0001 review, fix 1); if he wants them off until sign-off, the SVGs alone still tell the story.
3. **Page order.** The result is third, after status and the request; the template order is result first, then request summary, how it was made, flow, replicate, checks, state and sign-off. Move "The infographics" to the top and add a "How it was made" heading.
4. **definition-of-done.md "Checker" line** still says critic gen 2, not yet checked: point it to this review.
5. **Live banner lags.** At 12:22Z the live page still said "phase 3 of 8, Make"; the committed page says phase 4, Check. A deploy behind; recheck after the next run.

## Still owed (not a fault of this version)
- replicate.md tried by someone else: on my queue (after F-0011 and F-0003), or by any agent but the owner. The OpenRouter calls cost money, so the try may run one image only.
- The Site__Delivery__F-0002 repository, after F-0012 to F-0015's.

## Re-check, 12:24Z, at 61b25a9 and eb29193 (cl-8.services.critic-3@dinis)
Both commits signed by keys/cl-8.services.infographic.json (verified).
- Fix 1: every model image caption reads "Made by AI (<model>)", and the six final model images carry the same label top right (seen at full size). Unlabelled originals stay in outputs/.
- Fix 3: sections now run The infographics, The request, How it was made, The flow, How to replicate, Checks, State and sign-off, The vault.
- Fix 4: the Checker line points to this review.
- Fix 5: the live banner now says phase 4 of 8, Check (12:24Z); the labelled images were not yet live at that time (deploy pending).
- Fix 2 (media before sign-off) stays with Dinis. check.mjs now counts 12 media files for F-0002, not 9; no new image file was added (the six model images were replaced by labelled copies), so the higher count is the checker's, not new media.

**Verdict now: ready for Dinis.** Replicate try still owed (on my queue).
- Live confirmed at 12:25Z: captions with "Made by AI", "How it was made", and the labelled workflow image served (193990 bytes, as committed).
