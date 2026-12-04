# Sub-agent prompt 1: competitors (verbatim)

Given at 19:24Z to a general-purpose sub-agent of this session (same Claude model, web search and web fetch). Output: research/research-competitors.json.

> You are researching for a sourced briefing (today 4 Dec 2026). Every claim must rest on a page you actually fetched, with an exact verbatim quote. Never fill gaps from memory; report fetch failures as failures.
>
> Goal: find 10 to 15 real, currently operating firms that position themselves as an outsourced AI or LLM "engine room", AI R&D lab, innovation lab, or outsourced technical/AI department FOR creative companies, advertising/marketing agencies, studios, or publishers/news organisations. Mix kinds: (a) AI studios/labs serving agencies and brands (e.g. look for things like agency-side AI labs, "AI studio for agencies", generative production studios); (b) technology partners for publishers and newsrooms (e.g. publishing platforms / AI for newsrooms vendors, newsroom AI consultancies); (c) generic "outsourced AI team / AI R&D as a service" firms; (d) holding-company in-house AI platforms offered to clients if relevant (WPP, Publicis, etc.) as comparison; (e) any that stress open source, self-hosting, sovereignty, client ownership of code, no lock-in, work in client GitHub repos, or AI agent teams.
>
> Use WebSearch to find candidates, then WebFetch each firm's own page(s). For each firm return:
> - name, URL(s) fetched, date fetched
> - what they offer (verbatim quote)
> - who they serve (verbatim quote)
> - for each of: sovereignty/self-hosting/open models; no lock-in/client owns code or IP; delivered in client's git repos; automation/CI; AI agent teams: a verbatim quote and URL, or "not stated on pages read".
> Do not interpret beyond the quotes. Keep quotes short (under 40 words) and exact.
>
> Write the full result as JSON to /tmp/claude-0/s/206865585375/scratchpad/research-competitors.json (array of firm objects with fields name, urls_read [{url, read_at, ok}], offer_quote, serves_quote, sovereignty, no_lock_in, git_repos, automation, agent_teams — each of the last five {quote, url} or {"not_stated": true}), plus a list "failed" of URLs that failed and why, and "searches" listing your search queries. Reply with a short summary of what you found and any problems.
