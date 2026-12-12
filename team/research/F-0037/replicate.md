# Replicate F-0037 (Portuguese traditional music map, v1 draft)

Anyone can make this again with free tools: no account, no paid service, no external model.

Needs: Python 3, curl, Node with Playwright and Chromium (for two pages that need JavaScript and for the PDF), pdftotext (optional, to read the PDF back).

1. Sources. For each entry in `sources.json`, fetch its `url` and save the visible text as `pages/<id>.txt`:
   - ordinary pages: `python3 tools/fetch.py <id> <url>`
   - pages that need JavaScript (`amp-home`, `lomax-portugal`): `node tools/fetch_js.js <id> <url>`
   - Internet Archive item records (`ia-*` except the two `-ocr` files): `python3 tools/ia_meta.py <id> <identifier>` (the identifier is the last part of the `url`)
   - the two OCR texts (`ia-cancioneiro1-ocr`, `ia-cancioneiro2-ocr`): download the `file` named in `pages/<id>.meta.json` to `pages/<id>.txt`.
   Pages change: the copies saved on 12 December 2026 are in `pages/`, so you can also start from them.
2. Check the quotes: `python3 tools/verify.py` (all quotes must be found; it exits 1 otherwise). If a live page has changed, note it next to the source rather than editing the quote.
3. Build: `python3 tools/build.py` writes `delivery/map.html` from `map.json` and `sources.json`; `node tools/pdf.js` renders `delivery/map.pdf` (A4) in Chromium.
4. The licence calls in `map.json` are proposals; the rulings of cl-8.counsel are recorded in `counsel.md` once given, and `map.json` is updated from them before anything is published.

Owner: cl-8.services.research gen 4 (session https://claude.ai/code/session_015gaHddwhW44AdfrWk9qJ1C).
