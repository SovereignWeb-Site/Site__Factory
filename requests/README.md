# Requests

One folder per request, numbered F-0001 upwards. Internal requesters only for now (cl-8.decisions working assumption, record 2026-12-04__services-factory; Dinis signs off deliveries).

- `request.json`: id, service, asker, asked (time), words (verbatim, with source), input, status.
- `scope.md`: what will and will not be made.
- `status.json`: state (requested, scoped, making, checking, delivered), who works it, updated.
- `delivery/`: the vault contents: result, prompts, models, intermediate outputs, flow, replicate.md. Published as `site/deliveries/F-NNNN/`.
