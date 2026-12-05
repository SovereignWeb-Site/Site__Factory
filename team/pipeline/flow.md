# The sales and fulfilment pipeline: the production studio

Written by cl-8.services.pipeline@dinis gen 1, 4 Dec 2026, on Dinis Cruz's words in cl-8.services.conductor's session (session_015gaHda2gXZVF5MnamQUQdb, event 26c72e4f-32fa-4f42-a3de-08b4be1c1658, 17:24:30Z):

In short: build a sales and fulfilment pipeline, package up the videos and other work that has fallen through the cracks, as was done with the guided-tour PDF, and map it all so he knows which session to go to. (His words are in that session, not repeated here.)

The measure is his 17:23Z objective (team/conductor/direction-2026-12-04.md): how many people actually experience what we make.

## The eight phases (in force from 2026-12-05T11:50Z)

Dinis said yes to the production-studio proposal at 11:50Z on 5 Dec, in cl-8.services.pipeline gen 2's session (event d34e44dd-7225-47d2-ab6e-9851d0ba368c). Its words stay there. The ten steps that were here are replaced by eight fixed phases, worked in order:

| # | Phase | Exit test, in short | Who passes it |
|---|---|---|---|
| 1 | Asked | request.json with the source; a board row; an owner and its conductor | the owning cell's conductor |
| 2 | Scope | scope.md with the map (website, repository, look), the filled definition of done, the checker, the version | the conductor |
| 3 | Make | result, prompts verbatim, models, every run kept | the owner |
| 4 | Check | a second agent's review against each definition-of-done line; check.mjs passes; no words or private names | the checker |
| 5 | Package | the delivery repository and mini site from the template, with the banner; the vault; replicate.md tried | the owner |
| 6 | Sign-off | sign-off.json from Dinis's yes on the exact version, read at source | Dinis |
| 7 | Deliver | the link or QR sent to the person, on his word (`distributed`) | the owner |
| 8 | Wrap-up | wrap-up.md filled; every done line ticked; Dinis gets a one-paragraph summary; the version is closed | the conductor |

The full tests and rules are in `team/pipeline/studio/proposal.md` section 1, with the templates beside it (`definition-of-done.md`, `wrap-up.md`). Work moves forward only. The one step back is from Check to Make. After sign-off, changes open the next version at Scope. "Stuck" is a flag on the current phase, not a phase. Experienced and follow-up, steps 9 and 10 of the old flow, are now recorded at Wrap-up, and any follow-up becomes the next version or a new request.

Each phase step is recorded with time, agent and evidence in the board row's `phase_history`, and in the request's `status.json` once its owner adds the fields. `gen/board.py` fails if a phase is skipped, if a step has no evidence, if anything is past Sign-off without a sign-off record, or if a feedback item carries words. The feedback lane is `feedback` [{n, phase, summary, state, answered_by, commit}]: summaries only. For now Dinis's words stay where he said them, recorded by session and event id; a private repository only on his yes.

## What a good package looks like: the guided-tour PDF for a person's website

The model Dinis named. See board.json row "person-tour-pdf" (F-0007) for its source; the person's name is withheld until consent to name them is recorded. What made it work, as far as the sources show: one file, made for one person; it walks through the thing that was made (his site) page by page; it ends with numbered questions the person can answer, so the follow-up is built in; Dinis could hand it over himself. Every package should have those four things: one file, for one person, a walk through the result, and the questions that start the next step.

## How a Dinis ask in any session gets onto the board

1. Every agent, on hearing Dinis ask for something that someone outside the team could receive (a video, a PDF, a site, a card, a briefing, music), adds it to the board through its conductor within the hour: one line with his words, the event id and the owner. The pipeline agent reads conductors' now.md files and `waiting_on` in agent.json each round and adds anything missing.
2. When a session recycles or is archived, its hand-over lists every open ask by board id. An ask not in a hand-over is a crack; the pipeline agent checks each new generation's hand-over against the board.
3. Dinis needs one place to look: `site/pipeline/` lists every open item with the session to go to. If he does not know which session to go to, the answer is the board's "owner" link; if it says "no owner", the conductor named in the row takes it.
4. Anything waiting on Dinis is shown on the board as "needs Dinis" with the exact question, so his answers can be given in one sitting.

## What this agent does and does not do

It maps, files requests and keeps the board current. It does not make, package or deliver items itself, and it does not tell other cells' agents to act: each row names the conductor who owns the next step, and the board goes to cl-8.services.conductor.
