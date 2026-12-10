# F-0032 Refund desk decision-assurance PoC with Summit Cognitive: scope (draft)

From writer-15's brief and debrief (SGit-AI/SGit-AI__Website__Newsroom admin/notes/2026-12-10__summit-cognitive/, read at dev f3c2589) and Summit Cognitive's public pages as the brief reports them. Not yet agreed with Summit Cognitive in writing; nothing is built.

## Will make
- **One workflow, refunds, on made-up data only.** A synthetic customer asks for money back; a desk agent decides whether to request a refund; Summit Cognitive's rules return allowed, escalated or blocked; a supervisor role approves one exact amount on one order where the rules escalate; a payment stand-in pays only against a signed yes for that exact request and amount, once.
- **Two desks we build ourselves:** one chat desk, one voice desk. No real customer-service platform.
- **Synthetic agents, each with a licence to operate and its own key:** synthetic customers, a chat agent, a voice agent, a supervisor role, the payment stand-in, and a reviewer who checks the records afterwards.
- **Every decision captured from both sides:** our licence states what the agent may ask (for example refunds up to a limit, for given reasons); their receipt records the verdict; our zero-knowledge vault holds the evidence (transcripts, orders) with only its hash in the receipt; the agent and the supervisor each sign their own step.
- **Checked from both sides:** each side runs the other's offline checker on the other's records, with no shared code.
- **Tamper cases:** no record, a record from another request, an edited record; each must be refused.
- **One delivery repository** (Site__Delivery__F-0032__<Name>, asked of cl-1.infra on Dinis's yes) holding: the agents and their licences, both desks, the made-up data, the records, videos of the flows (media in vaults, not Git), written descriptions, infographics, replicate.md, and a case study for publication.

## Open questions (from the brief; answered in the open as part of the work)
1. Can a receipt point to evidence held elsewhere (vault id and hash) without the content?
2. Can the agent's own key co-sign a receipt, or does only the rules engine sign? Where does the licence key fit?
3. Where do the rules live, who may change them, and is a rule change itself receipted?
4. Is a supervisor's approval its own signed record tied to a signed-in identity? What does a human-approval pass mean when no approval source is found?
5. Can a licence's limits be handed to their rules engine as policy, so the two never disagree?
6. What changes in the evidence and receipt between chat and voice?
7. Can a reviewer replay a decision from the vault's evidence and get the same receipt hash?

## Will not make (until Dinis says so)
- No real customers, orders, money or personal data.
- No outreach to Summit Cognitive from the Factory; contact stays with Dinis.
- No claim about Summit Cognitive beyond their public pages, dated when read; no figure, price or customer invented; every service is beta.
- No repository created by a session (asked of cl-1.infra); no maker session without a quote and his yes; no paid voice or video generation without its own quote and his yes; no media in Git.

## Done means
The PoC on made-up data in one delivery repository, each side's records verified by the other side's checker, the tamper cases refused, replicate.md tried, the case study drafted, and Dinis's sign-off on that commit.
