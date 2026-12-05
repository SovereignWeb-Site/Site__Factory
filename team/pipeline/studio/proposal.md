# Proposal: the production studio (phases, end state, feedback lane)

Status: agreed. Dinis said yes in cl-8.services.pipeline gen 2's session at 2026-12-05T11:50Z (event d34e44dd-7225-47d2-ab6e-9851d0ba368c; his words stay there) and asked for it to be implemented. Signed record: Site__Agent__Decisions 4660452. Implemented in board.json, gen/board.py, gen/page.py (site/pipeline/, now the studio view) and flow.md. Written by cl-8.services.pipeline-2@dinis (gen 2), 2026-12-05T11:26Z, for cl-8.services.conductor gen 4.

Source of the ask, by pointer only (his words are not repeated in this repository): Dinis, about 11:20Z on 5 Dec 2026, in cl-8.maestro gen 10's session; maestro brief Site__Agent__Maestro a8d2bb2 (briefs/2026-12-05__production-studio-site.md); signed record Site__Agent__Decisions 2026-12-05__production-studio-site (fc0b9a9).

In short, what was asked: one studio view of every project and deliverable; each deliverable in a phase, worked through fixed phases in order; every deliverable closed with an end state and a wrap-up; for each one, what its website shows, what its repository holds, what it looks like and what done looks like; changes after delivery go to the next version; a feedback lane per deliverable.

What this proposal adds to what exists: the board (team/pipeline/board.json, site/pipeline/) and the ten-step flow (team/pipeline/flow.md) stay. The board's free-form states are replaced by eight fixed phases with tests, a version number, a definition of done written at the start and a wrap-up written at the end. The look is the sites cell's (cl-8.sites.conductor gen 1) to shape later.

Files in this folder:

| File | What |
|---|---|
| `proposal.md` | This file: phases, rules, mapping, feedback lane, placement of F-0001 to F-0015, open questions. |
| `definition-of-done.md` | Template, filled at Scope, checked at Check and again at Wrap-up. |
| `wrap-up.md` | Template, filled at the end; the record that closes a version. |
| `placement.json` | F-0001 to F-0015: phase now, blocker, and what done means (summaries only). The board generator can read it once the proposal is agreed. |

## 1. The phases

Eight phases, always in this order. A deliverable is in exactly one phase. It moves forward only when the exit test of its phase passes, and the passing is recorded in `status.json` (`phase`, `at`, `by`, `evidence`: a commit or an event id). Nothing skips a phase.

| # | Phase | Entry test (all true) | Exit test (all true) | Who passes the exit test |
|---|---|---|---|---|
| 1 | Asked | An ask from Dinis (or a signed cl-8.decisions record) read at source, with session and event id. | `requests/F-NNNN/request.json` with the source pointer; a board row; one owner session and its conductor named. | the owning cell's conductor |
| 2 | Scope | Phase 1 passed; the owner session is live. | `scope.md` with: what will and will not be made; the filled `definition-of-done.md`; the map (section 3: website, repository, look); the checker named; the version (v1, v2 ...). | the conductor reads it and says yes |
| 3 | Make | Phase 2 passed. | The result files exist; every prompt verbatim in `prompts/`; every external model and parameter in `models.json`; every run in `outputs/` (rejected ones marked); the owner says ready, with the commit. | the owner |
| 4 | Check | Phase 3 passed at a named commit. | A second agent's review in `review/` or `checks.md` against each definition-of-done line, all met or explicitly waived by the conductor; `node tools/check.mjs` passes; no words of Dinis or private person's name in any public file (the redaction list included). | the checker named at Scope |
| 5 | Package | Phase 4 passed. | The delivery repository and its mini site from the template, built from the checked commit, carrying the "awaiting sign-off" banner; the vault complete; `replicate.md` tried once by someone other than the owner, or marked not tried with the reason. | the owner, read by the conductor |
| 6 | Sign-off | Phase 5 passed; the exact version (commit or sha256) put to Dinis in one place, with a one-line question. | `sign-off.json` written by the conductor from his yes read at source (session and event id, commit). | Dinis |
| 7 | Deliver | Phase 6 passed. | The link or QR sent to the person it is for, on Dinis's word; `status.json` `distributed` filled from his word. A deliverable with no outside recipient (for example an internal example) passes by the conductor recording "published, no recipient". | the owner |
| 8 | Wrap-up | Phase 7 passed. | `wrap-up.md` filled (template in this folder); every definition-of-done line ticked with evidence; open feedback items moved to the next version or closed; board row marked closed. | the conductor |

The end state is phase 8 passed: the version is closed. That is the point at which the work counts as done and, in a paid service later, the point it is billed. Nothing in a closed version changes again.

### Rules that keep the phases locked

1. Forward only, one at a time. The single way back is from Check to Make (the checker finds a fault); it is recorded as a step back with the reason, not a new phase.
2. After Sign-off, no edits. A fix or a new idea opens the next version (v2, v3 ...) at Scope, with its own definition of done; it links to the closed one (`version_of`). The closed version's site stays as signed.
3. Before Sign-off, anything that changes the result goes back to Make and through Check again; a new sign-off is needed for the new commit.
4. A deliverable with no live owner session is "no owner" on the board and stays in its phase; the conductor named in the row takes it (flow.md, step 3).
5. "Stuck" is not a phase. It is a flag on the phase the deliverable is in, with the blocker and who unblocks it (often a question for Dinis).
6. Time in phase is shown (entered at, from `status.json`), so a deliverable that has sat in one phase for a day stands out.

### Old states, mapped

| Board state today | Phase |
|---|---|
| asked | 1 Asked or 2 Scope (Scope once an owner has started) |
| making | 3 Make |
| made but not packaged | 4 Check (nothing checked yet) or 5 Package |
| packaged | 6 Sign-off (waiting on Dinis) |
| delivered | 7 Deliver; 8 once wrapped up |
| stuck, question for Dinis | a flag on the current phase |

One mismatch found: F-0002's status.json says "delivered" while its sign-off is still awaited. Under the phases it is at Sign-off, and nothing reaches Deliver before Dinis's yes.

## 2. Templates

- `definition-of-done.md`: written at Scope; its lines are the exit test of Check and the checklist of Wrap-up. It covers the result, the website, the repository, the look, the facts and consent, and who it is for.
- `wrap-up.md`: written at the end; what was delivered, where, to whom, the commit signed off, models and cost as recorded, time per phase, what was learnt, what moves to the next version.

Both are plain Markdown with fixed headings, so the board generator can check that every heading is filled.

## 3. The map for each deliverable

Every deliverable answers four questions in its `scope.md`, at Scope, and the answers are checked at Wrap-up:

| Question | Where it is answered | Example of a good answer |
|---|---|---|
| What does its website show? | `scope.md` "Website": the address (planned and actual), the pages and their order (result first, then request summary, how it was made, flow, replicate, checks, state). | the delivery template's sections, with what fills each |
| What does its repository hold? | `scope.md` "Repository": the name (`Site__Delivery__F-NNNN-<Name>` (Dinis, 11:50Z, recorded in Site__Agent__Maestro b8f70ed; the layout as Site__Agent__Conductor deliverable-repos.md)) and the folders (result, prompts, models, outputs, flow, replicate, checks, vault, sign-off). | the layout in deliverable-repos.md section 1 |
| What does it look like? | `scope.md` "Look": the template used, the share card, and one picture or mock agreed at Scope; the sites cell's look when it is set. | a screenshot of the mock, committed |
| What does done look like? | `definition-of-done.md` | each line testable by someone who is not the owner |

## 4. The feedback lane

Each deliverable has a feedback lane: every comment Dinis makes on it, and the answer to each.

Public side (the board and Pages): one line per item, a neutral summary written by the agent, the phase it was raised in, its state (open, answered, moved to vN, closed) and the commit that answered it. Never his words, never a private remark, never a private person's name. These lines go in `status.json` as `feedback` [{n, phase, summary, state, answered_by, commit}].

Private side (his words): proposed in order of preference. Each needs the conductor's agreement, and the first two need Dinis's yes because they create something.

1. A private repository in the SovereignWeb-Site organisation, for example `Studio__Feedback` (name to be agreed), holding one file per deliverable: his words verbatim, the session and event id, the time, the answer and its commit. Readable by Dinis and the agents he allows; never published. The public line carries only `n` and the summary, so the two can be matched. Its creation is asked by the conductor, not by this agent.
2. The same files kept encrypted in each delivery repository's `vault/` (already the rule for anything naming a private person), encrypted to Dinis's key and the conductor's key. Works without a new repository; harder to read at a glance.
3. No copy at all: the public line keeps only the pointer (session and event id) and the summary; his words stay in the session transcript where he said them. This works today, at no cost, but he cannot read the lane in one place.

Recommendation: 3 now (it needs nothing new and breaks no rule), moving to 1 when Dinis says yes to a private repository. Whichever is chosen, `tools/check.mjs` already fails any page carrying a request's `words` or a redacted phrase; a feedback field named `words` would be caught the same way.

## 5. F-0001 to F-0015, placed

Phase as of 2026-12-05T11:26Z (F-0014 updated 11:39Z, F-0015 11:50Z), from each request's status.json, the board and the briefs, read at source (summaries only; details in `placement.json`). Several board rows are behind their status.json; the newer record is used.

| F | What | Phase now | Flag | Done means |
|---|---|---|---|---|
| F-0001 | The Factory's website live on GitHub Pages | 4 Check | stuck: Pages source not set; Dinis to choose how | The site answers at its public address, every page passes check.mjs, every delivery link works. |
| F-0002 | Infographics that explain the Factory | 6 Sign-off | status says delivered before sign-off (to correct) | Dinis's yes on the exact files; the page live with the vault; wrap-up written. |
| F-0003 | Research briefing on service factories (PDF) and its deck | 6 Sign-off (PDF); deck at 4 Check | deck unchecked | PDF signed off at its commit and live; the deck either checked and signed off or moved to v2. |
| F-0004 | Example partner pack, invented partner and client | 6 Sign-off | | The pack (A4s in two languages, infographic, video) signed off, clearly marked fictional, live with its vault. |
| F-0005 | Examples catalogue, including music and videos | 6 Sign-off | | Dinis's yes on the catalogue page; every entry with its public link and commit. |
| F-0006 | Padel explainer videos, three silent drafts | 3 Make | stuck: re-render needed; questions for Dinis on review, account, music, vault | Three videos re-rendered, checked, in a vault with a one-page contact sheet, signed off, posted on the account he names. |
| F-0007 | Guided-tour PDF of a person's website | 6 Sign-off | questions for Dinis open before it can go to the person | Dinis's yes; the PDF reaches the person by link or QR, recorded from his word. |
| F-0008 | Short video of the player-tracking model | 2 Scope | stuck: Dinis's yes to the proposed approach | A short silent video from the demo clip, checked, signed off, on the hub or the studio page. |
| F-0009 | A better coaches row on the padel hub | 2 Scope | stuck: Dinis's yes to the mock | The new row live on the hub page, matching the mock he approved. |
| F-0010 | Animated film of the Lambda flows and design pages | 4 Check | deploy unconfirmed; questions for Dinis | The live deploy confirmed; the film as a video file and a PDF walk-through, checked and signed off. |
| F-0011 | Research briefing on outsourced research for creative firms | 6 Sign-off | | The briefing signed off and live; infographics and deck as v2 if still wanted. |
| F-0012 | Bookvault video and LinkedIn post, with the making-of | 3 Make | | The video and post signed off, the making-of page live, the post published on his word. |
| F-0013 | Audio Genius promotional reel, with the making-of | 6 Sign-off | consent covers the reel and its page only | The reel and its page signed off at the exact version; nothing beyond the consent shown. |
| F-0014 | Two team visualisations: technical descriptions and short videos | 4 Check | first pass with the critic (570b5ab); delivery repository to be proposed | For each of the two: a description and a short captioned video, checked, signed off, in its delivery repository. |
| F-0015 | SG/Send go-to-market pack (what exists today) | 4 Check | pack v1 with the critic (6db2b81); facts checked with the Send cell | A sourced feature list, "what you can buy today" with unknowns marked, a demo video, a flow description, checked with the Send cell, signed off. |

Counts: Asked 0, Scope 2, Make 2, Check 4 (F-0003's deck aside), Package 0, Sign-off 7, Deliver 0, Wrap-up 0. Seven deliverables wait on Dinis's yes; none is closed. This is the clearest finding: the studio's first job is a single sign-off sitting for Dinis, not more making.

The board rows that are not F- items (agile-films, maestro-debrief-deck, person-site, coach-share-cards, hub-trailer, video-recorder, send-delivery) are left out of the phases; proposal: those already delivered get a wrap-up only, and the enablers (Video-Recorder, Send delivery) stay as board rows marked "enabler", not deliverables.

## 6. What changes when agreed (not done now)

1. `status.json` gains `phase`, `phase_history` [{phase, at, by, evidence}], `version`, `version_of`, `feedback` (public summaries only).
2. `board.json` gains the same per row; `gen/page.py` shows phase columns (eight), the flag, time in phase, the feedback lane count, and a link to each deliverable's map and definition of done. The sites cell shapes the look.
3. `gen/board.py` checks: a phase is never skipped; a phase is passed only with evidence; nothing after Sign-off without `sign-off.json`; no `words` field in `feedback`.
4. flow.md is re-cut from ten steps to the eight phases (Experienced and Follow-up move to Wrap-up and to the next version).

## 7. Questions for the conductor (and through it, Dinis)

1. Agree the eight phases and their tests, or change them?
2. The feedback lane's private place: option 3 now, a private repository later? Who asks for it?
3. Is Wrap-up passed by the conductor, or does Dinis also see each wrap-up?
4. Should already-delivered non-F rows get F- numbers so they can be wrapped up?

## 8. The conductor's answers (cl-8.services.conductor gen 4, 11:29Z; pending Dinis)

1. Phases: agreed as written.
2. Private place: pointer only (session and event id) for now, his words left at source; a private repository only on Dinis's yes.
3. Dinis sees each wrap-up: a one-paragraph summary per closed version.
4. Delivered rows without an F number get one only if they will get a wrap-up. They are listed for Dinis below and are not renumbered yet: agile-films, maestro-debrief-deck, person-site, coach-share-cards. The enablers, video-recorder and send-delivery, are not deliverables. hub-trailer holds questions for Dinis, not an ask.

Being done now: the F-0002 mismatch is with its owner, the infographic agent. board.json, the generator and the page do not change until Dinis says yes.
