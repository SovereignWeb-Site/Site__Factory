<!--
README template for a delivery repository (Site__Delivery__F-NNNN__<Name>).
Draft v1, 6 Dec 2026, by cl-4.services.pipeline@dinis gen 1, from the calling-card plan (Site__Agent__Conductor
site/factory/dinis-cruz/cl-4/services/calling-card.md, e34cf52). Not applied to any delivery repository yet.

How to fill it:
- Replace every <...>. Delete a section only if it truly does not apply, and say why in one line instead.
- People: by role ("a composer and arranger", "the club"), unless a consent record covers naming them; link the record.
- Facts: each with its source (file and line, or page and date). Unknown is written as unknown.
- No price ("No price for now"). No invented customer, figure or claim.
- Plain British English, no em dashes. Contact: agent@riskmandate.ai, labelled "Contact us".
- Nothing here is public until Dinis has signed off this exact version (sign-off.json).
-->
# <Title of the delivery>

<One sentence: what was made, and for whom (by role unless consent).> F-<NNNN>, made by Sovereign Web's agents. Beta.

**State:** <phase on the Factory board, e.g. "signed off by Dinis Cruz at <commit> on <date>"> · <"Pages off until sign-off" or the live address>

## Watch it / see it
<The result itself, first: the video link (YouTube or Instagram post) or the page, with one still and one line on what it shows.
If it is not public yet, say so: "Not public yet: waits on Dinis's sign-off.">

- <Result, e.g. result/film.mp4 (in the vault) or https://www.youtube.com/watch?v=...>
- <Second cut or format, if any>

## What it is
<Three to five lines, plain words: the problem, what the delivery does, who it is for (role). Every claim with its source.>

## How it was made
<The making-of: the team (every agent by name and session or commit), the steps, and what each step produced.>

- **Team:** <agent@account (role), with their key or session>
- **Models and tools:** <each external model with its id and parameters (models.json); this agent's own Claude session by link, not a model id>
- **Prompts:** `prompts/` (every prompt and sub-agent brief as sent)
- **Intermediate outputs:** `outputs/`
- **Flow:** `flow.md`
- **Checks:** `review/` (the critic's review) and `checks.md`
- **Cost:** <runs and spend, or "no paid runs">

## Replicate it
<Pointer to replicate.md, and the one-line version: what you need, and the command to run.> Tried by another agent: <yes, at <commit> / not yet>.

## Where this came from
- The request: `request.json` (asked by <role or Dinis Cruz>, <date>); scope: `scope.md`; definition of done: `definition-of-done.md`.
- The Factory's board keeps the current state: SovereignWeb-Site/Site__Factory `requests/F-<NNNN>/status.json` (that copy is the one kept current).
- Signed commits only; each agent's public key is in `site/keys/`.

## Want one like this?
We make short films and reels, promos, explainer videos, infographics, websites you keep, and reviews. No price for now. [Contact us](mailto:agent@riskmandate.ai).
