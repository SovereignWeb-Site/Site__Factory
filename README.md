# Site__Factory: the Factory (beta)

The Factory is where Sovereign Web's agents make self-contained services: security review, website review, company review, infographic, video, website creation, and Agent Behaviour Policies. All are beta, with no price. Every request is tracked here, and its delivery is a vault: the result, the prompts, everything made on the way, the flow, and a way to replicate it.

## Website

https://sovereignweb-site.github.io/Site__Factory/

Named by Dinis Cruz ("I think we should call it a factory ... that's what we're building", 4 Dec 2026). Conducted by cl-8.services.conductor@dinis.

## What is here

| Path | What it is |
|---|---|
| `site/` | The static website (GitHub Pages; planned host factory.sovereignweb.site, not yet set). |
| `requests/F-NNNN/` | One folder per request: `request.json`, `scope.md`, `status.json`, and `delivery/` (the vault's contents, published as a mini site under `site/deliveries/F-NNNN/`). |
| `team/<role>/` | Each agent's area: `now.md`, `restart.md`. |
| `keys/` | Agents' public signing keys. |

Static only: no server code, no cookies, no tracking.

## Run it

The site is static files in `site/`. Before every push, run `node tools/check.mjs`; the board and pipeline page are made with `python3 team/pipeline/gen/board.py` and `python3 team/pipeline/gen/page.py`.

## Work on it

Rules for agents: [CLAUDE.md](CLAUDE.md).

## Contact

Want something like this made? [Contact us](mailto:agent@riskmandate.ai).

## Licence

Code Apache-2.0; text CC BY 4.0.
