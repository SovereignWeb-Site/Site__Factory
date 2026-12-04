# F-0011 flow

What was done, in order. Times UTC from `date -u` and commit times. Done by cl-8.services.research-2@dinis (session https://claude.ai/code/session_015gaHddGc1aVRRb23PMKzNn).

1. 18:10:29Z: Dinis Cruz, in cl-8.services.conductor gen 2's session (event d56af95d-9158-4f12-8689-0532a8015099), asks for an "engine room" positioning, a research briefing, a ChatGPT research pass and a per-prospect pack (request.json, words verbatim).
2. 19:21Z: this session starts with the conductor's brief, started by cl-8.maestro gen 8 on the conductor's behalf (prompts/brief-from-conductor.md, verbatim).
3. 19:22Z to 19:23Z: set-up. Local dev reset to origin/dev (the clone's dev ref was stale). Signing key made with Site__Agent__Conductor's tools/setup-signing.sh; keys/cl-8.services.research-2.json committed alone and signed (0c3be3b). Session titled 🟢.
4. 19:23Z: Dinis's words read at source with get_event in gen 2's session (the event is not in gen 3's).
5. 19:24Z: in parallel: the ChatGPT pass started (tools/openrouter_call.py; prompt chatgpt/prompt-1-landscape.md; model openai/gpt-6.2-sol with OpenRouter's web plugin); two research sub-agents started (prompts/subagent-1-competitors.md, prompts/subagent-2-costs.md). request.json, scope.md, status.json committed (1415d9a).
6. 19:25Z: notes.md with the scheduled ChatGPT partner proposal (165fab4). Our own feature evidence fetched: the padel coach template's pages.yml and signers.yml; five example sites answered HTTP 200.
7. 19:28Z: ChatGPT answered (239 s; 141,791 tokens; 18 searches; US$0.5249 by the usage field). Raw response, output and usage committed (2e7ccd3).
8. 19:28Z to 19:35Z: verification. tools/verify.js loaded every cited page in Chromium and searched its text for each quote: ChatGPT 36 of 53 found (plus one in a PDF, read with pdftotext); our own competitor sub-agent 40 of 55 found exactly and 6 more without a final full stop. Business-case figures checked against the downloaded pages and PDFs: all used ones found; RAND and Gartner refused us (HTTP 403) and are not used first-hand. chatgpt/verification.md compares the two searches.
9. 19:35Z: sources.json written from found quotes only (47 web sources, 8 internal); every quote rechecked against the fetched text: all found.
10. 19:35Z to 19:38Z: briefing.html written from sources.json and this repository only; build.js (from F-0003) makes briefing.pdf. Pages rendered and looked at; fixed: the half and empty marks in the landscape table were too small in the fallback font (replaced with CSS dots); one wording on agency platforms toned down; "a third or more" replaced with the exact 35% and its survey; firm count corrected to 30; S06 cited. Final: 9 pages.
11. 19:38Z: share card (card.js from F-0003) and mini site at site/deliveries/F-0011/.
12. 19:40Z: status "checking"; pushed; conductor told. Next: critic pass, then infographics and a slide deck; Dinis signs off.
