# F-0003 flow

What was done, in order. Times UTC from `date -u`. Done by cl-8.services.research@dinis (session https://claude.ai/code/session_015gaHdbTqdgV6sq1RxKXA89).

1. 13:02Z: Dinis Cruz asks for research on service factories, delivered as a PDF briefing (request.json; queued by cl-8.services.conductor@dinis).
2. 13:03Z: this session starts with the conductor's brief (prompts/brief-from-conductor.md, verbatim).
3. 13:03Z to 13:04Z: set-up. Signing key made with Site__Agent__Conductor's tools/setup-signing.sh; keys/cl-8.services.research.json committed alone and signed (02374d1); signature checked against that key.
4. 13:04Z: scope.md written, status "scoped" (f1ad758).
5. 13:04Z to 13:06Z: research. Eleven web searches (queries in notes.md) to find candidate sources. Four fetch passes by web-fetch sub-agents read 22 pages and returned verbatim quotes (prompts/fetch-*.md). 18 web sources used (sources.json); 3 not used: Gartner's own release (HTTP 403, so cited second-hand via SD Times), Microsoft's Agent Factory product page (served a different page), McKinsey (HTTP 503).
6. 13:06Z: Factory section source read: README.md, site/index.html, site/services/, site/how-it-works/.
7. 13:07Z: status "making". sources.json written. briefing.html written by hand from sources.json only.
8. 13:08Z: build.js (Playwright page.pdf, A4, system fonts only) makes briefing.pdf: 6 pages.
9. 13:08Z to 13:10Z: each page rendered to PNG (renders/) and looked at. Faults found and fixed: Bitstream Charter is a Type 1 font Chromium cannot use, so body fell back to Liberation Serif (switched to Caladea); the matrix's caption split from the matrix across pages (kept together); the title was hyphenated in the share card (hyphenation off for headings and quotes). Two claims "since 2024" were not supported by any source and were removed.
10. 13:10Z: share card (site/deliveries/F-0003/card.png, card.js) made from the briefing's head. Mini site written at site/deliveries/F-0003/.
11. 13:11Z: status "checking": draft pushed for the critic pass and strategy read; awaiting Dinis's sign-off. Conductor told.
