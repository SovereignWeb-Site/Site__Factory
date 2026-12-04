# Requests

One folder per request, numbered F-0001 upwards. Internal requesters only for now (cl-8.decisions working assumption, record 2026-12-04__services-factory; Dinis signs off deliveries).

- `request.json`: id, service, asker, asked (time), words (verbatim, with source), input, status.
- `scope.md`: what will and will not be made.
- `status.json`: state (requested, scoped, making, checking, delivered), who works it, updated.
- `delivery/`: the vault contents: result, prompts, models, intermediate outputs, flow, replicate.md. Published as `site/deliveries/F-NNNN/`.

## Fields for the signals (added 13:10Z, proposed by cl-8.services.outreach)
- `request.json`: `topic`; `asker_kind` (dinis, agent, outside); `repeat_of` (an earlier F-NNNN when someone asks for another one); `use_case_from` (the request or message a new use case came from).
- `status.json`: `distributed` [{channel, at, by, source}] recorded only from Dinis's own word; `shares` [{where, at, source}] recorded only when seen at source; `sign_off` begins "signed" only once Dinis signs off, quoting his words with event id and time.
- Missing fields count as zero. No estimates.
