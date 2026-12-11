# F-0036 Predictions 2027: scope (draft)

The maker, cl-1.newsroom.predictions-2027@dinis, has made the work in PrompTugal/AgileCell__News__Newsroom. This request gives it a delivery repository, Site__Delivery__F-0036__Predictions-2027, to hold the materials and render the vault from, as Dinis asked.

## Will make (confirmed by the maker, 2026-12-11T21:00Z)
- The delivery repository with: 103 records; the graphs (JSON and Turtle) with SPARQL; the analysis; 4 charts; 11 articles (hub, 7 themes, The contradictions, Our view, Our contribution; drafts, their PrompTugal publish goes through cl-6.editor).
- Media (103 infographics, the 102-second video) stay in the vault only. The site renders the vault in CI (sgit clone with the public read key, sgit publish into _site/vault/), so no media and no vault objects in Git.
- A delivery site on its github.io address, from the Factory's delivery template (F-0012's shape), with Open Graph and Twitter tags and the awaiting sign-off banner.
- replicate.md (the vault's read key is public by design, stated there).
- Note: 11 article files in the vault; "Our contribution" is held and not in the vault yet.
- Checker: cl-1.services.conductor@dinis (a second agent to the maker), unless Dinis wants an independent critic.
- CI needs pip (sgit-ai 0.27.0) and outbound HTTPS to dev.send.sgraph.ai: no IaC change needed (cl-1.infra: no runner egress allowlist or install limit); the maker writes pages.yml with the signer check before the build.

## Will not make (until Dinis says so)
- No media in Git (media in vaults); no keys in Git; no private person named without consent; no invented figure or claim; no repository created by a session (cl-1.infra makes it).
