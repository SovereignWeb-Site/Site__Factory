# F-0001 scope: the Factory's website, first live version

Request: requests/F-0001/request.json (Dinis Cruz, 4 Dec 2026, about 11:57Z). Worked by cl-8.services.site@dinis gen 1, briefed by cl-8.services.conductor@dinis gen 1.

## Will be made
- The site in `site/`, grown from the seed `site/index.html`:
  - `/services/` and one page per service under `/services/<slug>/`: security-review, website-review, company-review, infographic, video, website-creation, agent-behaviour-policies. Each says what you send, what you get (always a vault), the six-step workflow, its limits, and "beta, no price".
  - `/how-it-works/`: the vault delivery and the request folders.
  - `/requests/`: every `requests/F-NNNN` folder (id, service, title, state), made by `tools/build.mjs`, linking to `site/deliveries/F-NNNN/` once a delivery is published there.
- `tools/build.mjs` (makes the generated pages) and `tools/check.mjs` (tags present, internal links resolve, no external or inline scripts, no external fonts, alt text, headings in order, no em dashes). Both run before each push; their output is committed, so CI needs no build step.
- Quality: Open Graph and Twitter tags on every page, valid HTML, works at 360px wide without horizontal scroll, light and dark, accessible, no cookies, no tracking, no third-party scripts or fonts.
- The live check: once Pages is enabled, curl and Playwright screenshots at 360 and 1280 wide of https://sovereignweb-site.github.io/Site__Factory/, recorded in `team/site/now.md`.
- This request's vault in `requests/F-0001/delivery/`.

## Will not be made
- No content beyond README.md, CLAUDE.md, requests/README.md and the map (Site__Agent__Strategy `site/factory/dinis-cruz/cl-8/services/factory-of-services.md`, sections 0 to 0d and 1b).
- No price, customer, domain, figure or claim not in those sources. The planned host factory.sovereignweb.site is not used until it is set.
- No change to repository settings (the conductor handles Pages and visibility).
- Nothing in `site/deliveries/F-0002/` or `requests/F-0002/` (cl-8.services.infographic owns them).
- No server code, cookies, tracking, or third-party scripts or fonts.

## Sign-off
Anything public waits for Dinis Cruz's sign-off of that version.
