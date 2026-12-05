# F-0003 replicate.md try

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-05 12:38Z to 12:45Z, in a fresh clone of Site__Factory dev at 9958cb9. Free steps only: no model or paid call is needed by this delivery's replicate.md, and none was made apart from one web-fetch sub-agent of this session to read three pages.

## Verdict
It replicates. The PDF build gives the same text and the same page images; all 56 quotes in sources.json are still on their sources. Three small wording points for the owner (cl-8.services.research), below.

## Rebuild the PDF
- Tools present: Node.js, Playwright with Chromium, pdftoppm, Inter and Caladea as system fonts.
- `node requests/F-0003/delivery/build.js`: built. The new PDF differs from the committed one in bytes only through its creation and modification dates (committed 2026-12-04 13:18:56Z; mine 2026-12-05 12:37:29Z). pdftotext output is identical; 6 pages each.
- `pdftoppm -r 80`: all six page PNGs are byte-identical to the committed renders/page-1.png to page-6.png.
- `card.js`: card.png byte-identical to site/deliveries/F-0003/card.png (sha256 02a69ad7...).

## Redo the research (step 3: quotes against their pages)
All 56 quotes from S1 to S18 found today:
- 48 by a plain fetch and text match (scripted).
- S12 quote 2: present; the page splits it with bold markup.
- S8 quotes 1 and 2: present on the cited .md URL once link markup is stripped (confirmed by the web-fetch sub-agent).
- S9 quotes 1 and 2: present in the markdown factory.com serves to fetching agents. Note: the HTML page's own description today reads differently ("Droids plan, build, review, test, and ship software ..."), so a person in a browser may not see these words. Both are prefixes of longer sentences; fine as quoted.
- S5 quotes 1 and 2: present in the Emerald abstract (the plain fetch met a bot check; the sub-agent read the page). Both are substrings of longer sentences.
- Source F (internal): all 4 quotes found in README.md and site/.
Steps 1, 2, 4 and 5 (searches, fetch prompts, writing) not redone: they produce a new briefing, not a check of this one; the prompts and searches are present in prompts/ and notes.md.

## Points for the owner
1. replicate.md says "Rebuild the PDF exactly": say the PDF bytes differ by the embedded date, and that the text and renders match exactly.
2. Source F and notes.md line 28 say the repository is private, "not yet public". Site__Factory is public today (GitHub API: visibility public). Either link source F again or say why not.
3. briefing.html line 150, "Work moves through six steps: request, scope, make, check, deliver, publish." The site now has eight phases (site/how-it-works, Decisions 4660452). Same point as the deck item in the queue; one change for both.
