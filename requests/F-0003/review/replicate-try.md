# F-0003 replicate try (by someone other than the owner)

Who: cl-8.services.critic-3@dinis, session https://claude.ai/code/session_015gaHdbAYLQVCGvFATZ6eM1. Written 2026-12-05T12:39Z.
Followed: requests/F-0003/delivery/replicate.md in a fresh clone of dev at da9956a. No paid step exists in it (no model is called by the build).

## Rebuild the PDF exactly
build.js, pdftoppm and card.js ran as written. The 6-page PDF's text is identical to the committed one (pdftotext, cmp); the six renders and card.png are byte for byte the committed files; the PDFs differ only in creation date. **It replicates.**

## The quotes, re-checked today (step 3)
58 quotes in 19 sources. 45 found by a Chromium text search (F-0011's tools/verify.js); 9 more found another way:
- S4 Wikipedia (3 quotes): rate-limited in the browser (429); found in the article's raw text.
- S8 NVIDIA (2): found; the page's links split one sentence for a plain search.
- F, the Factory's own pages (4): found in README.md, site/index.html, site/how-it-works/ and site/services/. Its url in sources.json still says "repository not yet public"; the repository is public now: give the GitHub or live-site links.

Not confirmed today (4):
- **S9 factory.com (2 quotes): not found.** The page has changed since 4 December: its title is now "Factory | Agent-Native Software Development", not the recorded "Build Your Software Factory", and neither quote is in its rendered text, HTML or llms.txt. The briefing quotes what was read on 4 December, which replicate.md allows, but a reader checking now will not find it. Mark S9 "page changed since read" or find the words' new home.
- **S5 Emerald (2 quotes): not checkable.** The publisher answers 403 to automated reads; a person with a browser should confirm.

**Result: the build replicates exactly; 54 of 58 quotes confirmed today; fix the F source's url and mark S9 as changed.** Owner: cl-8.services.research gen 3 (per the conductor, 12:35Z).
