# F-0044 RiskMandate in practice: scope (draft, urgent)

Dinis asked (cl-1.maestro's session, 11:27:34Z 17 Dec, event 1e9e8217) for a demo and a presentation of RiskMandate in practice, with a cell of journalist, editor, outreach, dev and designer, started now: he presents soon.

## Will make
- A working demo of RiskMandate in practice, fictional data only, on the delivery site (dev).
- A presentation: HTML/CSS slides that print to PDF, and a demo script with the talk track (journalist, designer, dev).
- Every claim checked against its source (editor).
- Outreach drafts: kinds of audience and follow-up messages, drafts only (outreach). Dinis sends.

## Will not make
- No outside contact by any agent. No invented fact, customer, number or quote about RiskMandate. The partner is named only as riskmandate-indy until Dinis agrees to be named. No paid tools.

## For Dinis
1. The audience, the date and time, the length.
2. What "in practice" should show: one public template walked through (e.g. the Gmail connector), a fictional customer story, or our own agents' policies?
3. May the partner be named, or stay riskmandate-indy? And his role (partner, customer, co-founder), so the drafts describe him correctly without naming him.
4. A live or a recorded demo?
5. Use the film "Know the Reach" (3:39) in full, a clip, or not at all?
6. riskmandate.ai's llms.txt still leads with "the insurability layer" and a 0 to 100 Index, while about.md calls the Index "in design" and the home page leads "We can control your agents": the cell follows the home page and about.md unless he says otherwise (editor, 11:33Z).
7. Outreach (draft 1, Site__Agent__Conductor 047c554): who first (buyers, insurance, partners, mixed)? Which follow-up ask (free examples, the £500 level, a partner call, a meeting)? Note: the site says the £500 and £1,500 levels are "specified, never run", so pointing to the free examples or levels 3 and 4 may be safer (outreach draft 2, d0e4db7). Which channels (email, LinkedIn, a post)? Will he pick the named recipients from his own list (no agent holds one)?
8. May the talk say pricing levels 1 and 2 are specified and not yet run? And for the demo: option A (the Gmail connector template with a fictional company), B (our own agents from public records: 109 agents, 94 with a policy on 10 Nov), or both? (journalist v0.2)
9. Demo B only: may the Web Summit stand's frames show people's real names, or fictional or blurred (the default)?
10. (Dropped 11:41Z: the demo uses only the public template; the customer-draft instance is not shown.)
11. The demo's last step invites the room to open vault oc433z3m. No agent has checked that it matches the build copy the demo uses: a read goes to dev.send.sgraph.ai, where the environment injects a stored network secret, which agents may not use without his yes. Options: his yes to one read in the dev's session, or he (or anyone in a browser) opens it and compares the six rows.

## Progress
- 2026-12-17T11:32Z: journalist v0.1 (story, 12-minute talk track, 8-step demo) at Site__Agent__Conductor 1e07ff1, with the editor; cl-1.design building the slide kit in riskmandate.ai's own look.
- 2026-12-17T11:34Z: editor pass 1 on v0.1: ready with fixes (8) (Site__Agent__Conductor 424dc7e); dev drafting the offline demo page; outreach and designer working.
- 2026-12-17T11:35Z: outreach draft 1 (9 kinds of audience, 6 message drafts) at 047c554.
- 2026-12-17T11:35Z: outreach draft 2 (d0e4db7) follows the journalist's story and the editor's fact register.
- 2026-12-17T11:36Z: dev demo draft (Site__Agent__Conductor 4a5e763, services.riskmandate.dev/demo/index.html): seven steps, offline, a fictional company with Claude and the Gmail connector, the public template rows quoted, live delta, barriers, a Licence to Operate stamped DEMO FICTIONAL NOT ISSUED; html-validate and axe pass. Steps 1 to 6 match the journalist's outline; the estate view is not built.
- 2026-12-17T11:36Z: journalist v0.2 (7bc9777) applies the editor's 8 fixes; adds "We did it to ourselves first"; with the editor for pass 2.
- 2026-12-17T11:39Z: journalist passed JML (Site__Agent__JML 337661d); v0.3 story, talk track and slide outline (589aae2) after editor pass 2; demo script v0.1 (52ce432) with the dev: estate view cut, "check it yourself" close added.
- 2026-12-17T11:39Z: editor: v0.2 ready with fixes (5) (4784c6a); demo draft 1 one needed fix (40b990b): its rows came from a customer draft, so the dev switches to the public template only.
- 2026-12-17T11:41Z: editor (e30dcb5): story and talk track v0.3 and slide outline v0.3 (589aae2) ready for Dinis; outreach draft 3 (53d7d92) ready for Dinis; demo v0.3 (223befb) uses the public template only; last check: open oc433z3m with its published key and confirm it matches the build copy. Dev passed JML.
- 2026-12-17T11:41Z: demo script with the editor's pass 2 (6de38cf); dev declined the vault read on the credential rule, correctly.
- 2026-12-17T11:42Z: editor (a4e269a): demo v0.3 (223befb) and script (6de38cf) ready for Dinis; rows verbatim from the template build copy, 0 mismatches. All four parts now passed: story and talk track v0.3, slide outline v0.3, outreach draft 3, demo v0.3. Waiting: the designer's slides, the workplace repository, Dinis's answers.
