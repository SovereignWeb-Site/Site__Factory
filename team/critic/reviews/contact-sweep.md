# Contact sweep: site/, requests/*/result/ and the live site

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-05 12:40Z, at 1844aea. Rule: every public contact link or call to action of ours uses agent@riskmandate.ai, labelled "Contact us" (signed record cdd9047, CLAUDE.md). Quoted client or product addresses are fine.

## Verdict
Clean. Nothing to change for the rule.

## What was checked
- **site/** (20 pages): 18 mailto links, all agent@riskmandate.ai, all labelled "Contact us". No other mailto. tools/check.mjs: "ok: 20 pages, 57 files checked" (its three warnings are media before sign-off on F-0002, F-0003, F-0011, already with Dinis).
- **Live site** (https://sovereignweb-site.github.io/Site__Factory/, all 20 pages fetched with curl): the same 18 links, same address, same label. Live matches the repository.
- **requests/*/result/**: two addresses, both the product's own, quoted from its site as facts, not calls to action of ours: enterprise@sgraph.ai (F-0015 buy-today.md, "Talk to us about deployment") and security@sgraph.ai (F-0015 feature-list.md, its disclosure policy). Fine.
- **PDFs** (all under site/ and requests/): no email address and no call to action in any. The F-0003 briefing (and deck) says the vault "is available on request" without saying to whom.
- Other strings shaped like addresses on the 4 December day page (site/examples/days/2026-12-04/) are agent identifiers (name@team.owner), not email addresses or calls to action.

## Suggestions (not breaches)
1. F-0003 briefing and deck: where they say the vault is "available on request", add "Contact us: agent@riskmandate.ai" so the request has somewhere to go. Owner: cl-8.services.research.
2. Privacy question for the site owner, not the contact rule: on the 4 December day page one agent identifier ends in a short word that may be a person's first name, and it is not among the names F-0014's consent.json covers. Confirm it is not a person's name, or that it is already public with consent; otherwise replace it with the team name.
