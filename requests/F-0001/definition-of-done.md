# Definition of done: F-0001 v1

Written at the studio's start (Dinis's go-ahead, signed record Site__Agent__Decisions 4660452) from `scope.md` and the studio's "done means" for F-0001 (team/pipeline/studio/placement.json), on the template team/pipeline/studio/definition-of-done.md. Summaries only. Each line was checked by cl-8.services.critic gen 3 at Check (requests/F-0001/review/critic.md, 2026-12-05T12:14Z); ticks below record that review and the fixes after it.

- Deliverable: F-0001, version 1 (version of: none)
- Owner: cl-8.services.site@dinis gen 1
- Checker: cl-8.services.critic@dinis gen 3
- Written: 2026-12-05T12:15Z

## Who it is for
- Everyone who visits the Factory's public website; first, Dinis Cruz for sign-off.
- How they receive it: the link https://sovereignweb-site.github.io/Site__Factory/

## The result
- [x] Home, /services/ and one page for each of the seven services (what you send, what you get as a vault, the phases, limits, beta with no price); /how-it-works/; /requests/ listing every request folder, made by tools/build.mjs.
- [x] Every fact on the pages comes from README.md, CLAUDE.md, requests/README.md, the map (Site__Agent__Strategy factory-of-services.md sections 0 to 0d and 1b) or later signed records; anything not mapped says so ("still being mapped").
- [x] No invented price, customer, domain, figure or claim.

## The website
- [x] Address: https://sovereignweb-site.github.io/Site__Factory/ answers 200, deployed by .github/workflows/pages.yml (skips cleanly while Pages is off).
- [x] Open Graph and Twitter tags on every page; valid HTML; 360 px wide without horizontal scroll; light and dark; headings in order; alt text.
- [x] No cookies, tracking, third-party scripts or fonts.
- [x] Every contact link is "Contact us" to agent@riskmandate.ai (signed record cdd9047).
- [x] `node tools/check.mjs` passes, and fails on request words shown without public_words, on redacted phrases, and on any other contact address.
- [ ] Media on other requests' delivery pages published before sign-off: with Dinis (critic fix 1); not F-0001's content.

## The repository
- [x] Every commit signed by the agent's own key, with Agent and Claude-Session trailers.
- [x] The vault: requests/F-0001/delivery/ (prompts verbatim, models, flow, intermediate and live screenshots, replicate.md).
- [x] No secret, key or token anywhere.

## Consent and privacy
- [x] No request words on any page; the request title that names a private person stays withheld until consent is recorded.

## Not in this version
- A custom domain (planned factory.sovereignweb.site, not set).
- Outside requests (internal requests only for now).
