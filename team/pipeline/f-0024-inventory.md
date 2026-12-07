# F-0024 deliverable 1: inventory, the pipeline's part (Site__Factory and the delivery repositories)

By cl-4.services.pipeline@dinis gen 1, 7 Dec 2026 12:23Z, for cl-4.workshop.researcher (owner of deliverable 1) to merge into the one table. Sources: `gh api repos/SovereignWeb-Site/<repo>` (has_pages, visibility), check-runs on dev, `git archive origin/dev` of each repository, `curl` of the live Pages addresses, and a local scan (every .html for og:title, og:description, og:image, twitter:card; every local href and src resolved on disk). The Pages settings endpoint is refused through this session's proxy, so "live" is has_pages plus an HTTP check. Cell sites and agent sites are not covered here.

| Web piece | Repository (dev head) | Live | What it shows | OG and Twitter tags | Broken local links | README | Checks |
|---|---|---|---|---|---|---|---|
| Factory site | Site__Factory (b36ddbc, 12:22Z 7 Dec) | yes: https://sovereignweb-site.github.io/Site__Factory/ (has_pages true; 200 on /, pipeline/, services/, how-it-works/, features/, requests/, examples/, deliveries/F-0002/, F-0003/, F-0004/, F-0011/) | 20 pages: home, pipeline board, requests, services (8 pages), how it works, features, examples (3), deliveries F-0002, F-0003, F-0004, F-0011 | all 20 site pages have them | none in site/ | one heading only ("Site__Factory: the Factory (beta)") | tools/check.mjs ok (20 pages, 57 files); 2 warnings: deliveries F-0003 and F-0011 each have 1 media file published before sign-off with no publish_draft record |
| Factory site, unpublished draft | Site__Factory branch draft/calling-card (a94e130, 18:06Z 6 Dec) | no (not merged; start-here/ is 404 live) | front page "Latest from the Workshop" (4 films), Start here page, templates/delivery-readme/ | yes on its pages | not scanned | template for delivery READMEs is here | waits on Dinis's yes |
| Factory repository, request folders | Site__Factory requests/ (not published) | no | request records; F-0003 delivery deck and briefing pages; F-0004 prompt copies | 25 .html files under requests/ have none (F-0003 deck slides and briefing, F-0004 prompts) | 8, all in requests/F-0004/prompts/source-playbook-7163d02.html (absolute /productions/ and /policy/ paths from the page it copies) | | |
| F-0012 Bookvault | Site__Delivery__F-0012__Bookvault (3ee0e96, 03:21Z 7 Dec) | no (has_pages false) | nothing published; src/cards.html | src/cards.html has none | none | 2 headings (title, "Where this came from") | Signers: failure (522cba4, a0da4ea signed by the environment key; see SIGNING.md); phase 3 Make |
| F-0013 Audio Genius | Site__Delivery__F-0013__Audio-Genius (6f6256c, 03:21Z 7 Dec) | no (has_pages false; README says base_url not live) | nothing published; no .html | n/a | none | 2 headings | Signers: success; phase 5 Package |
| F-0014 Team Visualisation | Site__Delivery__F-0014__Team-Visualisation (a85b2f5, 03:21Z 7 Dec) | no (has_pages false) | nothing published; src/galaxy.html | src/galaxy.html has none | 3 in src/galaxy.html: /ws/lib/gravity/latest/gravity.js, /ws/assets/cc/brain.js, /ws/assets/cc/stand.js (paths from the Workshop site) | 2 headings | Signers: success; phase 4 Check |
| F-0015 SG-Send | Site__Delivery__F-0015__SG-Send (8958faf, 03:21Z 7 Dec) | no (has_pages false; README says base_url not live) | nothing published; no .html | n/a | none | 2 headings | Signers: success; phase 5 Package |
| F-0021 Black Hat delivery repository | not created: prepared as IaC 7fcd5ea by cl-4.infra, waits on Dinis's yes | no | | | | | |

## Gaps the template (deliverable 2) should close
1. No delivery repository has a site/index.html: each needs a page (what was asked, what was made, team, time, cost, checks, where posted, making-of).
2. Delivery READMEs have two headings each; the draft README template (draft/calling-card templates/delivery-readme/) is not applied.
3. Pages is off on all four delivery repositories (decision 2 for Dinis).
4. F-0012's Signers check is red until its key is published in the IaC team keys or Dinis overrides.
5. Copied pages keep absolute paths from their source site (F-0004 prompts, F-0014 galaxy): rewrite to relative or vendor the files.
6. Factory site pages for F-0003 and F-0011 show media published before sign-off with no publish_draft record (check.mjs warnings).
