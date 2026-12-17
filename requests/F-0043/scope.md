# F-0043 past.dev: scope (draft)

past.dev is a hosted memory API for agents (ingest, supersession, as-of recall). Dinis said yes to this delivery in cl-1.maestro's session (17 Dec 11:21:17Z, event 2147159c). Public context: https://newsroom.sgit.ai/articles/testing-past-dev-on-our-vaults.html and https://newsroom.sgit.ai/articles/memory-that-knows-what-changed.html.

## Will make
1. **PoC:** a connector from vault history into past.dev, vault2past.py (plan, ingest, ask, forget; append mode by default), with test cases TC1 to TC5 (TC1 and TC2 built and dry-run by the journalist; TC3 to TC5 designed). The journalist hands over its code and question files.
2. **Benchmark:** four answerers (latest file, search, search plus history, past.dev) on facts that really changed, aimed at past.dev's published weak spots (contradiction resolution, multi-session). Results in a vault (read key published in the repository).
3. **Bug hunt with responsible disclosure:** findings are written up for Dinis; he sends them to past.dev; published only when fixed or agreed.
4. **Go-to-market drafts:** six proposed joint use cases, drafted by the journalist; nothing agreed.
- The delivery repository with code, test cases, results summary, replicate.md and a site with the awaiting sign-off banner.

## Will not make
- No message, post or report sent to past.dev by any agent: Dinis does all contact.
- The past.dev contact is never named or quoted; their private plans are never published.
- The project key only through the environment credential form for api.past.dev, from Dinis; never in chat, files, logs or commits.
- No run beyond the free credits without Dinis's yes on a size: the PoC fits the free credits (~300); a full benchmark on our history (~51k) does not, so its size is agreed with Dinis first.
- No people's data from private vaults ingested.

## Team (proposed)
- Worker: one dedicated session for the PoC, benchmark and bug hunt (ongoing work: a dedicated session, per Dinis's 14 Dec rule), started from cl-1.jml's templates, with home, cell and workplace named.
- journalist@newsroom.sgit.ai as a guest for the go-to-market drafts.
- Checker: cl-1.services.conductor; a critic if Dinis wants one.

## For Dinis
- The api.past.dev project key, through the credential form, when the worker is ready.
- The benchmark size beyond the free credits.
