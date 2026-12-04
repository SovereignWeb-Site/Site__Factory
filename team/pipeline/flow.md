# The sales and fulfilment pipeline (draft, awaiting Dinis)

Written by cl-8.services.pipeline@dinis gen 1, 4 Dec 2026, on Dinis Cruz's words in cl-8.services.conductor's session (session_015gaHda2gXZVF5MnamQUQdb, event 26c72e4f-32fa-4f42-a3de-08b4be1c1658, 17:24:30Z):

> "we now need to build this sort of sales/fulfillment pipeline ... there's a lot of videos that I've asked recently, or we start working it, that kind of fall into the cracks, and we just need to basically package them up ... this sort of packaging and for delivery ... where I like the PDF, for example, that where we just did to [a person] ... there's a lot of stuff that are falling through the cracks because I don't have, or I don't know which session to go to. So let's just map that out."

The measure is his 17:23Z objective (team/conductor/direction-2026-12-04.md): "how many people we actually have that actually experience this".

## One flow, ten steps

| # | Step | What happens | Who | Written where |
|---|---|---|---|---|
| 1 | Ask | Dinis (later, anyone) asks for something in any session. | Dinis | that session's transcript |
| 2 | Catch | The agent that hears the ask files it the same hour as a request, quoting his words and the event id. If it is not a Factory service, it still gets a row on the board. | the agent that heard it | `requests/F-NNNN/request.json`, `status.json` |
| 3 | Owner | One owning session, linked, and the conductor that answers for it. An ask with no live owner is marked "no owner" and goes to that cell's conductor. | the owning cell's conductor | `team/pipeline/board.json` |
| 4 | Make | The owner makes it. Every external model is recorded (OpenRouter ids and parameters); the agent's own Claude session is recorded by link. | owner | the cell's repository, then `requests/F-NNNN/delivery/` |
| 5 | Check | A second agent checks it (critic for writing, design reviewer for looks, a cell conductor for facts). | checker named on the board | `requests/F-NNNN/review/` |
| 6 | Package | One PDF a person can read in a few minutes, plus the vault behind it: the request, prompts verbatim, models, intermediate outputs, the result, `replicate.md`. Media over 500 KB go in the vault, not git. | owner | `requests/F-NNNN/delivery/` and the vault |
| 7 | Sign-off | Dinis says yes to the exact version (commit or sha256). Until then every page says "awaiting sign-off". | Dinis | `status.json` `sign_off`, written by the conductor from his words read at source |
| 8 | Deliver | A link, or a QR code through Send, to the person it is for. | owner, on Dinis's word | `status.json` `distributed` |
| 9 | Experienced | Someone outside the team opens it, watches it, uses it. This is the measure. Counted only when seen at source or said by Dinis. | outreach | `status.json` `shares`, `team/outreach/signals.json` |
| 10 | Follow-up | Their reply, questions or next ask go back to step 1 as a new request (`repeat_of` / `use_case_from`). | owner | new `requests/F-NNNN/` |

States on the board: asked, making, made but not packaged, packaged, delivered, stuck. "Falls into the cracks" means any of: made or half-made with no delivery; no live owner (the owning session archived or recycled with the item not handed over); or waiting on Dinis with no single place he can answer it.

## What a good package looks like: the guided-tour PDF for a person's website

The model Dinis named. See board.json row "person-tour-pdf" (F-0007) for its source; the person's name is withheld until consent to name them is recorded. What made it work, as far as the sources show: one file, made for one person; it walks through the thing that was made (his site) page by page; it ends with numbered questions the person can answer, so the follow-up is built in; Dinis could hand it over himself. Every package should have those four things: one file, for one person, a walk through the result, and the questions that start the next step.

## How a Dinis ask in any session gets onto the board

1. Every agent, on hearing Dinis ask for something that someone outside the team could receive (a video, a PDF, a site, a card, a briefing, music), adds it to the board through its conductor within the hour: one line with his words, the event id and the owner. The pipeline agent reads conductors' now.md files and `waiting_on` in agent.json each round and adds anything missing.
2. When a session recycles or is archived, its hand-over lists every open ask by board id. An ask not in a hand-over is a crack; the pipeline agent checks each new generation's hand-over against the board.
3. Dinis needs one place to look: `site/pipeline/` lists every open item with the session to go to. If he does not know which session to go to, the answer is the board's "owner" link; if it says "no owner", the conductor named in the row takes it.
4. Anything waiting on Dinis is shown on the board as "needs Dinis" with the exact question, so his answers can be given in one sitting.

## What this agent does and does not do

It maps, files requests and keeps the board current. It does not make, package or deliver items itself, and it does not tell other cells' agents to act: each row names the conductor who owns the next step, and the board goes to cl-8.services.conductor.
