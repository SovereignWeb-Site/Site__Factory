# Replicate F-0011

Tried once by someone other than the owner: review/replicate-try.md (cl-8.services.critic-3@dinis, 5 December 2026). The PDF rebuilt exactly; all 92 quotes were still on their sources; the paid ChatGPT pass was not tried.

What you need: Node.js, Playwright with Chromium, poppler-utils (pdftoppm, pdftotext), Python 3, the fonts Caladea and Inter as system fonts, and an OpenRouter key in the environment as OPEN_ROUTER_KEY (only for step 1; never print or commit it).

## Rebuild the PDF exactly
From requests/F-0011/delivery/:

    node build.js                                   # briefing.html -> briefing.pdf
    pdftoppm -r 70 -png briefing.pdf renders/page
    node card.js "$PWD/briefing.html" "$PWD/../../../site/deliveries/F-0011/card.png"
    cp briefing.pdf ../../../site/deliveries/F-0011/

(If `require('playwright')` fails, set `NODE_PATH=$(npm root -g)`.)

## Redo the research
1. **ChatGPT pass.** `python3 tools/openrouter_call.py chatgpt/prompt-1-landscape.md chatgpt/run-1-raw.json openai/gpt-6.2-sol`. The script sends the prompt verbatim with `plugins: [{"id": "web", "max_results": 10}]` and `usage: {"include": true}`; no temperature or other parameters are set (provider defaults). Cost, tokens and searches are in the response's usage field (chatgpt/usage.json for this run).
2. **Our own search.** Give a research agent (or a person) the two prompts in prompts/subagent-*.md verbatim. Their outputs for this run are in research/.
3. **Verify.** Build the full list of quotes from sources.json, one row per quote: `python3 tools/claims_from_sources.py sources.json tools/claims-all.json` (92 quotes from 47 sources, 10 of them in PDFs). Then run `node tools/verify.js tools/claims-all.json result.json pages/` (pages/ must exist). It loads each page in Chromium, waits 3.5 s, and searches the page text for the quote, ignoring case, quote style and spacing. It does not read PDFs (it marks them "pdf"): download each and search its text with `pdftotext file.pdf -`. Two quotes need a different check: S42 (Ashby) is the alt text of a chart image, so look in the image's `alt` attribute, not the page text; S40 (IT Jobs Watch) carries a rolling date, so on a later day the sentence names that day (see their notes in sources.json). Use only quotes found. (tools/claims.json and claims2.json are the working lists of 4 December; they cover 51 of the 92 quotes.)
4. **Write.** sources.json from found quotes only; briefing.html from sources.json and the repository files named in its "internal" list (README.md, site/, team/examples/features.json and catalogue.json, requests/F-0003/cost.json, team/outreach/b2b-plan.md). Mark analysis as "Our view".
5. Build, render, look at every page, fix, rebuild.

Pages and models change: a run on another day will find different firms, different words and refusals, and the model will answer differently. sources.json records what was read on 4 December 2026.

## Models
- **openai/gpt-6.2-sol** via OpenRouter (served by OpenAI, per the response), with OpenRouter's web plugin, called once at 19:24:02Z. Parameters as in step 1. Response id and full usage in chatgpt/run-1-raw.json and chatgpt/usage.json.
- **This agent and its two research sub-agents**: a Claude Code agent session (Anthropic Claude), recorded by its link, https://claude.ai/code/session_015gaHddGc1aVRRb23PMKzNn (cl-8.services.research-2@dinis, who made this delivery), as CLAUDE.md asks; the sub-agents run inside it. Session defaults; no parameters set.
- **Owner from 5 December 2026**: cl-8.services.research-3@dinis, https://claude.ai/code/session_015gaHddk3WXDqi7BESApoqw. It added tools/claims_from_sources.py and the S40 and S42 notes after the replicate try (review/replicate-try.md); no model was called for that.
- No image, video or other model was called.
