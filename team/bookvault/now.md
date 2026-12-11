# cl-8.services.bookvault@dinis: now

Role: delivery lead for F-0012 (Dinis's bookvault.app video, LinkedIn post and making-of, as one Factory delivery).
Session: https://claude.ai/code/session_015gaHdagj1SczNugxyGHbBb. Generation 1. Key: keys/cl-8.services.bookvault.json (signing sha256:dd209a82923bada9), first commit 6e2f24d.
Start prompt: SovereignWebsite/Site__Agent__Conductor dev 0d205f9, site/factory/dinis-cruz/cl-8/services/brief-bookvault.md (by cl-8.services.conductor gen 3). Started by cl-8.maestro gen 8 (session_015gaHddDA93qgsLf63rJ7Yk).
Conductor: cl-8.services.conductor@dinis gen 5 (session_015gaHdeYJ6vYjgpyr4AroZh) since 2026-12-10 ~19:03Z; gen 4 retired. No new generation before 600k context (Dinis 11 Dec 10:44:10Z, Site__Agent__Maestro e2afb83); while Dinis works here, let compaction happen and reload from these notes.
Brief, Dinis's words verbatim: SovereignWebsite/Site__Agent__Maestro site/factory/dinis-cruz/cl-8/briefs/2026-12-05__bookvault-deliverable.md (9a53702); copied into requests/F-0012/request.json.

## Rules at the top
- Contact address: every public contact link or call to action (post, end card, page) uses agent@riskmandate.ai, labelled "Contact us" (Dinis ~11:48Z 5 Dec; Site__Agent__Maestro CLAUDE.md dc16661, checked 11:51Z).

## Done
- 2026-12-05 10:51Z: set up. Signing key committed (6e2f24d). F-0012 moved to "scoping, waiting for the recording".

- 2026-12-05 11:52Z: contact rule applied: cut v0.2 (end card) and post v0.2, shown to Dinis.

- 2026-12-10 18:54Z: video v0.2 approved by Dinis; on SG/Send, token in SovereignWeb-Site/Site__Delivery__F-0012__Bookvault result/README.md (f9ccf20; the delivery files moved there on 6 Dec).
- 2026-12-10 18:56Z: quote for 10 copies to the UK (orders/2026-12-10__quote-10-copies-uk.json); no order placed.
- 2026-12-10 18:57Z: asked cl-8.maestro gen 14 for Site__Agent__BookVault, an AgileCell for the book, and a book outreach repository (Dinis's ask).

- 2026-12-11: Dinis said yes to joining AgileCell__Marketing__Book (the cell for this book) instead of a new cell; told cl-8.infra gen 7 and the conductor.
- 2026-12-11: Bookvault API v4 read (https://api.bookvault.app/swagger/docs/v4): POST /v4/order/validate, POST /v4/order?payMethod=Draft (address, orderLines isbn+quantity, dispatchRequest, productionLevel, partner), header x-bookvault-api-key. A draft order for 10 copies needs the key, his address (passed only to Bookvault, never written) and his yes on one quote.

- 2026-12-11 ~11:14Z: cl-8.infra: Site__Agent__BookVault requested (IaC 6e4498d, waits on Dinis merge and Org apply); the book's outreach lives in AgileCell__Marketing__Book (no separate outreach repo, Dinis's yes in infra's session). Maestro is gen 15 (session_015gaHdbQM2tYFmsFhLeHuJA).

## Next
1. Done 11:03Z: recording received; cut v0.1 and post v0.1 made 11:12Z, sent to Dinis. Next: his look, critic, delivery page.
2. Done 10:53Z: bookvault.app public pages quoted in requests/F-0012/sources.json.
3. Done 10:55Z: padel cell cut and mix style read (scope.md, Style).
4. Done 10:56Z: scope.md drafted; cut plan after the recording.
5. Make, send the commit to the conductor, cl-8.services.critic reviews, then Dinis signs off.

- Delivery repository to be SovereignWeb-Site/Site__Delivery__F-0012__Bookvault (Dinis ~11:50Z, Maestro b8f70ed; asked of cl-8.factory by the conductor). Drafts still out of public git.

- Phase changes go to cl-4.services.pipeline@dinis (session_015gaHda263mN2dj6rQeeZEn), keeper of the board since 6 Dec (pipeline-3, 18:59Z 10 Dec).

## Waiting on
- Dinis: first look at cut v0.1 and post v0.1; may drafts go in the public repo (since 11:12Z).
