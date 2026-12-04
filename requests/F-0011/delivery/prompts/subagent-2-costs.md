# Sub-agent prompt 2: business-case figures (verbatim)

Given at 19:24Z to a general-purpose sub-agent of this session (same Claude model, web search and web fetch). Output: research/research-costs.json.

> You are researching for a sourced briefing (today 4 Dec 2026). Every figure must rest on a page you actually fetched, with an exact verbatim quote. Never use figures from memory; report fetch failures as failures.
>
> Goal: published, citable figures for the business case of outsourcing AI/LLM capability versus building it in-house, especially relevant to small and mid-sized creative firms, agencies and publishers. Look for:
> 1. Salaries of AI/ML engineers (e.g. UK and US; government statistics, Levels.fyi, Glassdoor, Hays/Robert Walters salary guides, Stack Overflow developer survey).
> 2. Time to hire technical/AI roles.
> 3. Share of AI projects or pilots that fail or do not reach production (e.g. MIT NANDA 2025 "GenAI divide" report on 95% of pilots; Gartner predictions on abandoned GenAI projects; RAND report on AI project failure) — and any finding comparing bought/partnered vs built-internally success rates (the MIT report reportedly says purchased solutions succeed more often than internal builds: verify exact words).
> 4. Skills gaps: share of organisations lacking AI skills (e.g. surveys from IBM, McKinsey state of AI, UK government AI adoption research, Reuters Institute "Journalism, media and technology trends and predictions" on publishers and AI, WAN-IFRA, INMA).
> 5. Agencies and AI adoption (e.g. surveys of advertising agencies on AI capability; IPA, Forrester).
> 6. Vendor lock-in concerns as a barrier to AI adoption (surveys quoting share worried about lock-in, data sovereignty).
>
> Use WebSearch, then WebFetch the primary page (or a reputable report of it if the primary refuses, saying so). For each figure return: the figure, verbatim quote (under 50 words, exact), URL, publisher, publication date if shown, date read, and whether it was primary or second-hand.
>
> Write the full result as JSON to /tmp/claude-0/s/206865585375/scratchpad/research-costs.json (array of {topic, figure, quote, url, publisher, published, read_at, primary: bool, note}), plus "failed" (URLs and why) and "searches" (queries). Reply with a short summary and any problems.
