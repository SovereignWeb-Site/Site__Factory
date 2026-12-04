# Verification of the ChatGPT pass

Model: openai/gpt-6.2-sol via OpenRouter, web plugin (max_results 10), called 19:24:02Z, answered 19:28:01Z (239 s). Usage field: 133,761 prompt tokens, 8,030 completion tokens (2,916 of them reasoning), 18 web searches, cost US$0.5249 as reported by OpenRouter (usage.json).

Method: every URL the answer cited for a quoted claim was loaded in Chromium (tools/verify.js) between 19:28Z and 19:35Z and its rendered text searched for the quote, ignoring case, quote-mark style and spacing. A PDF was downloaded and read with pdftotext. Result: **36 of 53 quoted claims found on the page cited**; 17 not found or not checkable.

Not found does not mean false: some pages hide text in tabs or load it late. It means we could not see the words, so the briefing does not use them.

## Not found or not checkable

| Claim | Firm | Quote as given by the model | Result |
|---|---|---|---|
| C03 | KoobrikLabs | automate the busy work of cutting and transferring comic cels | HTTP 200, words not on the rendered page |
| C04 | Ability AI | You can self-host the open-source platform inside your own infrastructure | HTTP 200, words not on the rendered page |
| C05 | Ability AI | your agents live in your GitHub | HTTP 200, words not on the rendered page |
| C06 | Ability AI | You own the systems | HTTP 200, words not on the rendered page |
| C08 | Ability AI | Automate newsletters, trend discovery, and multi-channel distribution | HTTP 200, words not on the rendered page |
| C12 | Kartel | Resizes one master file into every retail and social size | HTTP 200, words not on the rendered page |
| C18 | Comfy | Cloud or in-house deployment with data ownership | HTTP 200, words not on the rendered page |
| C20 | Comfy | batch runs, CI, shell pipelines | HTTP 200, words not on the rendered page |
| C25 | Emergent Studio | third-party automation integrations | HTTP 200, words not on the rendered page |
| C27 | Fathm | generative AI, automation, and Rich Communication Services | HTTP 200, words not on the rendered page |
| C28 | Ingram Technologies | Deployed in your own stack, or hosted in our EU cloud | HTTP 200, words not on the rendered page |
| C29 | Ingram Technologies | You own what we ship | HTTP 200, words not on the rendered page |
| C32 | MagenticLabs | build new automations | HTTP 200, words not on the rendered page |
| C43 | Leadsourcing | Four agents, one growth engine | HTTP 200, words not on the rendered page |
| F06 | Horizon Labs | within 2-6 months | HTTP 200, words not on the rendered page |
| F07 | Project NANDA (mirror) | ~67% of the time | PDF; checked separately with pdftotext: found (line 772 to 773) |
| F08 | Gartner | at least 50% of generative AI projects were abandoned after proof of concept | HTTP 403 (Gartner refuses automated requests) |

## Found

| Claim | Firm | Quote |
|---|---|---|
| C01 | KoobrikLabs | studios |
| C02 | KoobrikLabs | scripts, briefs and client data stay in accounts you control |
| C07 | Ability AI | 14 specialized subagents for parallel task execution |
| C09 | Kartel | AI generation runs entirely within client-isolated infrastructure |
| C10 | Kartel | All deliverables are client-owned IP |
| C11 | Kartel | LoRA models are client IP |
| C13 | Ophelin | flexible deployment options |
| C14 | Ophelin | Workflow optimization with AI |
| C15 | Contender | Secure GPUs and storage, only yours |
| C16 | Contender | custom models your brand owns |
| C17 | Contender | Directed, not automated |
| C19 | Comfy | delivered and they |
| C21 | AInVFX | open-source or commercial |
| C22 | Vidia | Locally on your GPU or on any cloud |
| C23 | Vidia | queueing, live progress, GPU orchestration |
| C24 | Emergent Studio | edge system commissioning |
| C26 | PopTech Studio | custom AI agents, agentic workflows and business process automation |
| C30 | Ingram Technologies | reconcile and report on your numbers with an audit trail |
| C31 | MagenticLabs | running software inside your environment |
| C33 | Agentic Giants | inside your own cloud boundary |
| C34 | Agentic Giants | All code, models, prompts, eval sets, and docs are yours |
| C35 | Agentic Giants | git pushing to your GitHub org from week one |
| C36 | Agentic Giants | same CI checks, same deployment pipeline |
| C37 | Kinisys | Production deploy on your cloud |
| C38 | Kinisys | 100% of the IP is yours |
| C39 | Kinisys | Code in your GitHub from commit one |
| C40 | Kinisys | Automated tests & CI/CD |
| C41 | Kinisys | AI agents do the building |
| C42 | Leadsourcing | You keep everything we build |
| C44 | Leadsourcing | AI Engine Room |
| F01 | Incumbently | The median salary midpoint in machine learning engineer job postings is $205,000 |
| F02 | Penguin Random House via Built In | The salary range for this position is $180,000 to $220,000 |
| F03 | SHRM | median of 39 calendar days |
| F04 | KoobrikLabs | One-week sprint |
| F05 | KoobrikLabs | At least one real AI workflow, agent or project live |
| F09 | FT Strategies | build or buy |

## Comparison with our own research

- **Overlap.** The model and our own search (research/research-competitors.json) found almost entirely different firms. Shared ground: FT Strategies (we read its home page; the model cited its build-or-buy page) and the MIT NANDA report (both found the same ~67% against ~33% figure, with the same wording).
- **What the model found that we did not.** Creative-production studios (Kartel, Contender, Comfy's Forward Deployed Creatives, Vidia, AInVFX, Emergent Studio, KoobrikLabs) and, most useful for Dinis's question, engineering firms that state repository-first delivery: Agentic Giants ("git pushing to your GitHub org from week one") and Kinisys ("Code in your GitHub from commit one", "AI agents do the building"). Our search found none that state delivery into the client's git repositories.
- **What we found that the model did not.** The agency and holding-company side (WPP Open, Monks, Razorfish Beta Lab, Superside, AI Digital Labs, Launchcodex, DEV.co) and publisher platforms (Lyzr, Bridged Media, Bright Sites, Symbolic, Sourcefabric, Fueled/10up).
- **Accuracy.** 36 of 53 of the model's quotes were on the page it cited, and one more in a PDF. Its descriptions of firms were careful (it separated client-operating agents from agents doing the supplier's own engineering, and isolated infrastructure from self-hosting), and it flagged its own limits. It also supplied competitors' published prices, which this briefing leaves out (notes.md).
- **Our own sub-agent's quotes** went through the same check (research/verification-competitors.json): 40 of 55 found exactly, 6 more found once a final full stop was dropped, 9 not found and not used.
- **Conclusion.** Used as a second searcher, with every claim checked, the model widened the landscape at low cost. Used without checking, roughly one quote in three would have been unsupported.
