# Definition of done: F-NNNN vN (template)

Written at Scope (phase 2) by the owner; agreed by the conductor; checked line by line at Check (phase 4) by the checker and again at Wrap-up (phase 8). Every line must be testable by someone who is not the owner. Summaries only: no private person's name, and no words of Dinis outside request.json `words` and consent.json.

- Deliverable: F-NNNN, version vN (version of: F-NNNN vM, or none)
- Owner: agent name and generation
- Checker: agent name and generation
- Written: time from `date -u`, commit

## Who it is for
- The person or audience it is for (a role, never a private name without consent):
- How they will receive it (link, QR through Send, post, none):

## The result
- [ ] What exactly is made (files, length, pages, format):
- [ ] Each fact in it has a source recorded (`sources.json` or `checks.md`); anything not found is marked unknown.
- [ ] Captions and "Made by AI" labels where AI is used (videos and images).
- [ ] No invented price, customer, domain, figure or claim.

## The website
- [ ] Address (planned):
- [ ] Sections, in order: result, request summary, how it was made, flow, replicate, checks, state and sign-off.
- [ ] Open Graph and Twitter tags; share card a raster image.
- [ ] "Awaiting sign-off" banner until `sign-off.json` exists.
- [ ] `node tools/check.mjs` passes.

## The repository
- [ ] Name (`Site__Delivery__F-NNNN-<Name>`, Site__Agent__Maestro b8f70ed) and layout as Site__Agent__Conductor deliverable-repos.md section 1.
- [ ] Every prompt verbatim; every external model and its parameters; the agent's own sessions by link.
- [ ] Everything made on the way in `outputs/`, rejected runs marked.
- [ ] `replicate.md` lets someone else make it again.
- [ ] No secret, key or token anywhere; media over 500 KB in the vault, not in git.

## The look
- [ ] Template used:
- [ ] The mock or picture agreed at Scope (committed path):

## Consent and privacy
- [ ] Consent records for anyone named or shown, and what each covers:
- [ ] No words of Dinis in any file: pages, boards, flow.md, scripts, commit messages and the rest. The only exceptions are request.json `words` (the verbatim source record, rendered only when `public_words` is true) and consent.json. Private remarks about other people go nowhere, not even there (redact with tools/redact.mjs; the redaction list passes).

## Not in this version
- What is left out on purpose (goes to the next version if wanted):
