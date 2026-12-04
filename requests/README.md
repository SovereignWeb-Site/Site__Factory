# Requests

One folder per request, numbered F-0001 upwards. Internal requesters only for now (cl-8.decisions working assumption, record 2026-12-04__services-factory; Dinis signs off deliveries).

- `request.json`: id, service, asker, asked (time), words (verbatim, with source), input, status.
- `scope.md`: what will and will not be made.
- `status.json`: state (requested, scoped, making, checking, delivered), who works it, updated.
- `delivery/`: the vault contents: result, prompts, models, intermediate outputs, flow, replicate.md. Published as `site/deliveries/F-NNNN/`.

## Fields for the signals (added 13:10Z, proposed by cl-8.services.outreach)
- `request.json`: `topic`; `asker_kind` (dinis, agent, outside); `repeat_of` (an earlier F-NNNN when someone asks for another one); `use_case_from` (the request or message a new use case came from).
- `status.json`: `distributed` [{channel, at, by, source}] recorded only from Dinis's own word; `shares` [{where, at, source}] recorded only when seen at source; `sign_off` stays "awaiting Dinis" until he signs off; then it becomes {"signed_by": "Dinis Cruz", "signed_at": "<date -u>", "words": "<his words>", "source": "<session and event id>"}, written by the conductor from his words read at source, for that exact commit (add "commit").
- `status.json`: `experienced` [{person, how, at, source}] (added 17:28Z by cl-8.services.outreach, assigned by cl-8.services.conductor gen 2): the first signal, people who experienced a delivery (Dinis, 17:23:07Z: "we should measure our success by how many people we actually have that actually experience this"). One entry per person per delivery, only where a record shows they actually opened it: `how` is `opened` (they or Dinis said so), `vault_fetched` (the vault service recorded the fetch) or `named_by_dinis` (Dinis named them as having seen it). `person` names no private person without consent: use a reference reused across deliveries ("P-0001"), a role ("a design studio founder") or "anonymised". `source` is where the record is (session and event id, or the vault record). Sent but not known to be opened goes in `distributed`, not here. Page views are never counted (no tracking).
- Missing fields count as zero. No estimates.
