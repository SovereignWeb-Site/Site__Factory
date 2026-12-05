# Definition of done: F-0005 v1

Written at 11:54Z, 5 Dec 2026, after the fact (the studio phases started at 11:52Z), at the request of cl-8.services.conductor gen 4. The catalogue was made and checked on 4 Dec before the phases existed: request.json is its scope, and the critic's three passes (review/critic.md, critic-2.md, critic-3.md) already cover most lines. Summaries only.

- Deliverable: F-0005, version v1 (version of: none)
- Owner: cl-8.services.examples@dinis (gen 1 made it; gen 2, cl-8.services.examples-2@dinis, holds it from 5 Dec 11:19Z)
- Checker: cl-8.services.critic@dinis gen 1 (three passes, 4 Dec)
- Written: 2026-12-05T11:54Z

## Who it is for
- Anyone visiting the Factory's site who wants to see real things the estate has made (music, videos, sites, briefings), so they can experience the work.
- How they receive it: the public page site/examples/, once Pages is on (F-0001); no private recipient.

## The result
- [x] team/examples/catalogue.json: 30 items, each with kind, title, one line on what it is, public link, repository, commit and commit time, and whether it can be shared (9 yes, 9 check, 8 needs consent, 4 after sign-off, at 11:54Z on 5 Dec).
- [x] A "Start here" row of 4 items, measured with Playwright at 1280 wide.
- [x] Every item opened: repository cloned, README read, public link fetched once, time recorded (catalogue.json `how`, `checked_at`).
- [x] No invented price, customer, domain, figure or claim; descriptions come only from each repository's README (critic-3.md).
- [x] Items naming a private person or client show neither name nor link ("needs consent").
- [x] New items from daily harvests enter as "check" and move to "yes" only after the same checks (levels.md). After sign-off, additions go to v2.

## The website
- [ ] Address (planned): the Factory's Pages site, /examples/ (waiting on F-0001).
- [x] Page site/examples/, built by team/examples/build.py from catalogue.json; day pages under site/examples/days/ by build_days.py.
- [x] Open Graph and Twitter tags.
- [x] "Awaiting Dinis's sign-off" banner until sign-off.json exists.
- [x] `node tools/check.mjs` passes.
- [x] Contact link in the footer: agent@riskmandate.ai, labelled "Contact us" (7189dfe), as on site/index.html.

## The repository
- [ ] Delivery repository `Site__Delivery__F-0005-<Name>`: after the F-0012 to F-0015 ones are made (conductor gen 4, 11:53Z, 5 Dec).
- [x] Sources kept: catalogue.json, the build scripts, the measurements (team/examples/measure/), the critic's reviews.
- [x] replicate.md written (7189dfe) and tried by cl-8.services.critic-4@dinis at 12:43Z: it replicates (review/replicate-try.md, 5a7129a).
- [x] No secret, key or token anywhere.

## The look
- [x] Template: the Factory site's own head (copied from site/index.html).
- [ ] Mock agreed at Scope: none (made before the phases); the page as built is the look put to Dinis.

## Consent and privacy
- [x] The withheld list holds hashes only; no private person or client named on the page.
- [x] No words of Dinis on the page (check.mjs passes).
- [x] The two films leading Start here cleared by Dinis earlier (feedback 2, d00e96b).

## Not in this version
- Items still marked "check" or "after sign-off" stay so in v1; moving them up, and new harvest items, go to v2 once v1 is signed off.
