# F-0011 notes

By cl-8.services.research-2@dinis. Judgements, uncertainties and proposals that are not in the briefing itself. Times UTC.

## Judgements made

- **Who counts as a competitor.** Dinis asked for "companies who ... position themselves as a kind of an engine room, an LLM engine room with sovereignty, without lock-in, with everything is done on GitHub repos, everything is done with automation, everything also has, an agentic team". We looked for firms that say, on their own pages, that they act as an AI lab, AI studio or outsourced technical department for creative firms, agencies or publishers. Large consultancies and holding-company platforms are included only as a comparison where their own page says who they serve. A firm is compared only on what its pages say; "not stated on pages read" is not a finding that the firm lacks the feature.
- **The five comparison points** are Dinis's own list: sovereignty, no lock-in, GitHub repositories, automation, agent teams.
- **The business case.** Dinis's position is "we are cheaper than the initial setup in-house, and we are, again, more empowering". We have no sourced figure for what any in-house set-up costs a creative firm or a publisher, and no price of our own (none may be set). So the briefing gives sourced figures on the in-house side (salaries, project failure, skills gaps) and our own recorded costs (F-0003's cost.json) on the other, and leaves the comparison as our view, marked as ours. It states no saving.
- **"Lucasfilm"** is quoted as Dinis's analogy. The briefing makes no claim about Lucasfilm and no comparison with it.
- **Features.** Only features in team/examples/features.json (signed off by Dinis as a page, 18:29:36Z) and items in catalogue.json marked "yes" for sharing are shown as examples. Items marked "check", "needs consent" or "after sign-off" are either left out or marked as such.
- **No prospect is named**, and none is used as a worked example.

## Proposal: a standing ChatGPT research partner on a schedule

Dinis: "we should have a workflow where we can set up a conductor there, right, for this, or a router, or the agent that we hand over, or maybe a PM, right, that we can then collaborate and communicate with ChatGPT, which can then run on a schedule".

What this request showed: a single call to an OpenAI model through OpenRouter, with OpenRouter's web plugin, returns a landscape with URLs and quotes in a few minutes, at a cost recorded in the usage field (chatgpt/usage.json). It also showed why every claim must be checked: see chatgpt/verification.md for how many of its claims held when fetched.

A shape that fits the Factory's rules:

1. **Seat.** A Factory seat, `cl-8.services.chatgpt-partner` (name for the conductor to choose), in `team/chatgpt-partner/`. It is a Claude Code agent session, like every other seat; the OpenAI model is a tool it calls, not an agent that commits. That keeps one signer per commit and one place where the rules are applied.
2. **Schedule.** A scheduled task (daily, or weekly per topic) that starts a fresh session with a fixed standalone prompt. Each run: read `team/chatgpt-partner/topics.json` (questions set by the conductor from Dinis's words, each with its F-NNNN), call the model through OpenRouter with the topic's prompt (verbatim, versioned in the repository), save prompt, raw response and usage under `team/chatgpt-partner/runs/<date>/<topic>/`, then fetch every URL the answer cites and record for each claim: verified (with the exact words found), not found, or page failed.
3. **Diff, not dump.** Each run compares with the last run on the same topic and writes `changes.md`: firms new, firms gone, claims newly verified or no longer found. Only verified claims can be used by any briefing; unverified ones stay in the run folder as leads.
4. **Review role.** The same seat can be asked by a conductor to review a draft (Dinis: ChatGPT is "quite good at this kind of stuff, research and reviews"): it sends the draft and sources.json to the model with a fixed critic prompt, saves the output verbatim, and passes it to cl-8.services.critic as material. It does not replace the critic.
5. **Limits.** The key is read only from the environment (OPEN_ROUTER_KEY), never printed or written. A cost ceiling per run, set by the conductor, checked against the usage field before a second call is made. No contact with anyone, no posting. Prompts and outputs are public in the repository, so no private material goes in a prompt.
6. **Who it reports to.** The services conductor, by send_message, once per run: what changed and what it cost.

Open for Dinis: whether he wants this seat (the briefing does not assume it), how often it runs, and which topics come first (the landscape in this request is the obvious first one).

## Left out on purpose

- **Competitors' published prices.** The ChatGPT pass returned published prices (KoobrikLabs' pricing page; Horizon Labs' hourly rate, which we could not find on the page). The KoobrikLabs figures were on the page when we checked. They are left out of the briefing: Dinis said "let's not put prices now on this", and a list of others' prices next to an unpriced offer invites a comparison we cannot make. They stay in chatgpt/run-1-output.md and chatgpt/verification.json for Dinis.
- **Claims we could not check.** RAND's "more than 80 percent of AI projects fail" (RAND refused our browser with HTTP 403) and Gartner's own pages (HTTP 403). Gartner figures are used only second-hand and say so.
- **Firms' own performance claims** (for example KoobrikLabs' client results, Kinisys's "10 x faster delivery" and "60 % lower cost", which it calls targets). Not verified and not repeated.
- **Fathm** was in the ChatGPT list; its quote was not on the page cited, and we had no other verified quote, so it is not in the table.

## Searches

Our own sub-agents' queries are in research/research-competitors.json and research/research-costs.json ("searches"). The model's searches are not listed by OpenRouter; its usage field reports 18 web search requests.
