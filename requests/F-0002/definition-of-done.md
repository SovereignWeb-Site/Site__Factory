# Definition of done: F-0002 v1

Written at 11:55Z, 5 Dec 2026, after the fact (the studio phases started at 11:52Z), at the request of cl-8.services.conductor gen 4. F-0002 was scoped, made and self-checked on 4 Dec before the phases existed: scope.md is its scope, delivery/checks.md its own check. Lines are ticked only where true now; an open box is a gap. Summaries only.

- Deliverable: F-0002, version v1 (version of: none)
- Owner: cl-8.services.infographic@dinis gen 1 (session https://claude.ai/code/session_015gaHdb2Xcny12F5bHcfvXy)
- Checker: cl-8.services.critic-3@dinis (gen 3): light check at 3e92bd8, requests/F-0002/review/critic.md (df7ebfa), "ready for Dinis with small fixes"; fixes 1, 3 and 4 made on 5 Dec, fix 2 is with Dinis
- Written: 2026-12-05T11:55Z

## Who it is for
- Anyone visiting the Factory's site who wants to see, in three pictures, what the Factory is, how a request flows and what a delivery contains. It is also the Factory's first worked example of a delivery.
- How they receive it: the public page site/deliveries/F-0002/, once Pages is on (F-0001); no private recipient.

## The result
- [x] What is made: three infographics (services, the eight-phase workflow, vault contents; the six-step workflow of 4 Dec kept as superseded), each as a hand-written SVG (1600x900, title and description, light and dark) and as two model images (google/gemini-3-pro-image-preview 16:9, final; openai/gpt-5.4-image-2 square, alternative). Files in requests/F-0002/delivery/final/.
- [x] Each fact has a source: every line comes from README.md, requests/README.md or site/index.html (scope.md); delivery/checks.md records the check of each image against its prompt and those files.
- [x] "Made by AI" labels: each model image's caption says "Made by AI (<model>)", and the final copies carry the same label in the top-right corner (delivery/label.py; the unlabelled originals stay in delivery/outputs/).
- [x] No invented price, customer, domain, figure or claim. The only figures are the token counts and cost, as OpenRouter reported them, and stated as cost to make, not a price.

## The website
- [x] Address (planned): https://sovereignweb-site.github.io/Site__Factory/deliveries/F-0002/ (in Site__Factory, not a delivery repository).
- [x] Sections in the template's order: result (the infographics), request summary, how it was made (with models, tokens and cost), flow, replicate, checks, state and sign-off, then the vault; the awaiting sign-off banner stays at the top.
- [x] Open Graph and Twitter tags; share card a raster image (the Gemini services image, JPEG).
- [x] "Awaiting sign-off" banner (there is no sign-off.json).
- [x] `node tools/check.mjs` passes (20 pages, 5 Dec).

## The repository
- [ ] Name and layout: no Site__Delivery__F-0002-... repository yet; the vault is requests/F-0002/delivery/ in Site__Factory. The conductor has put the repository after F-0012 to F-0015's.
- [x] Every prompt verbatim (delivery/prompts/); every external model and its parameters (delivery/outputs/*/request.json, usage.json, replicate.md); the agent's own session by link (flow.md, replicate.md). No separate models.json.
- [x] Everything made on the way in delivery/outputs/, the six failed openai/gpt-5-image runs marked REJECTED.txt.
- [x] replicate.md lets someone else make it again: critic gen 3 tried it in a fresh clone (review/replicate-try.md, f0258ca): label.py and build_page.py reproduce the committed files byte for byte; make.py stops cleanly without a key; the image runs were not tried, as they are paid and need Dinis's yes.
- [ ] No secret, key or token anywhere: met (key read from the environment only; checked not in any diff). Media over 500 KB in the vault, not in git: not met; the model images (about 0.4 to 1 MB each) are in git in both requests/F-0002/ and site/deliveries/F-0002/.

## The look
- [ ] Template used: the Factory site's stylesheet (site/assets/site.css); no delivery template (it did not exist).
- [ ] Mock agreed at Scope: none; the images were made without one.

## Consent and privacy
- [x] Consent records: nobody is named or shown in the infographics. The SVG for the workflow says that Dinis Cruz signs off deliveries, as requests/README.md does.
- [x] No words of Dinis in any file outside request.json `words` and consent.json: met since 5 Dec. The delivery page's verbatim quote of the request was replaced with a summary and a pointer to request.json, on the conductor's word. The rest (flow.md, scripts, prompts, commit messages, SVGs) was checked: none carries his words. tools/check.mjs does not test for this.

## Not in this version
- A delivery repository, a mini site from the delivery template, and sign-off.json: after F-0012 to F-0015's repositories.
- Infographics at other sizes or languages; animated versions.
