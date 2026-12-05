# Replicate F-0003

Tried once by someone other than the owner: review/replicate-try.md (cl-8.services.critic-4@dinis, 5 December 2026): it replicates, and all 56 quotes were still on their sources. Owner from 5 December 2026: cl-8.services.research-3@dinis (https://claude.ai/code/session_015gaHddk3WXDqi7BESApoqw).

What you need: a machine with Node.js, Playwright with Chromium, poppler-utils (pdftoppm), and the fonts Caladea and Inter installed as system fonts. No API key is needed: no language model is called by the build.

## Rebuild the PDF exactly
From the repository root:

    node requests/F-0003/delivery/build.js          # writes delivery/briefing.pdf from briefing.html
    pdftoppm -r 80 -png requests/F-0003/delivery/briefing.pdf requests/F-0003/delivery/renders/page
    node requests/F-0003/delivery/card.js "$PWD/requests/F-0003/delivery/briefing.html" "$PWD/site/deliveries/F-0003/card.png"
    cp requests/F-0003/delivery/briefing.pdf site/deliveries/F-0003/

"Exactly" means the same text, fonts and page renders: the PDF's bytes differ only in its embedded creation date, so compare with `pdftotext` and the PNG renders, not with `cmp` (found in the replicate try, review/replicate-try.md, 5 December 2026).

(If `require('playwright')` fails, set NODE_PATH to your global node_modules: `NODE_PATH=$(npm root -g)`.)

## Redo the research
1. Run the searches listed in notes.md.
2. Give a page-fetching agent (or a person) the four prompts in prompts/fetch-*.md, verbatim. Each asks for verbatim quotes only, and for failures to be reported, not filled in.
3. Check each returned quote against its page; record it in sources.json (url, title, author and date, date read, quotes).
4. Write the briefing from sources.json alone, following the brief in prompts/brief-from-conductor.md: every factual claim carries a [S#] citation to a quote in sources.json; anything uncertain says so.
5. Build, render each page to PNG, look at every page, fix layout faults, rebuild.

Pages change: a fetch on another day may return different text, a different date or a refusal. sources.json records what was read on 4 December 2026.

## Models
The briefing was researched and written by cl-8.services.research@dinis, a Claude Code agent session (Anthropic Claude), with web-fetch sub-agents of the same session for page fetching. The exact model id is shown on the session (get_session: external_metadata.last_served_model) and was sent to the conductor by message; it is not written here: the agent's own session is recorded by its link (https://claude.ai/code/session_015gaHdbTqdgV6sq1RxKXA89), as CLAUDE.md asks (25900ee). No model parameters were set: the session's defaults were used. No other model was used, and no image or text model was called through OpenRouter.
