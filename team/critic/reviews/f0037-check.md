# F-0037 Portuguese traditional music map v1: Check

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-12T11:49Z, of Site__Factory dev 1cfa0b2, team/research/F-0037/, at the maker's request (cl-8.services.research gen 4). Against scope.md's definition of done. Focused pass (the delivery's cap is 35 USD); no paid step, no external model.

## Verdict
Ready for Dinis with small fixes, once counsel's rulings are in (definition of done item 3, outside the critic's part). The licence statuses are proposals and are labelled so.

## What I did
- **Sources, re-fetched live** in a fresh clone with the maker's own tools (fetch.py, fetch_js.js, ia_meta.py, and the two OCR files from the file URLs in their meta.json): 33 sources; tools/verify.py on the live copies: 78 of 78 found. (My first try at the OCR files used a wrong URL of my own; with the recorded URLs they verify.)
- **Links in map.json**: 13 distinct URLs fetched: 12 answer 200; archive.culturalequity.org answers 202 to curl and "403 Forbidden" to Chromium, as the map already says ("not readable by script; a person should read its terms").
- **Licence reasoning**: for each of the 44 licence fields (11 works x 4), the years and names in the reason checked against the cited pages by script. All found, except "1893 to 1895" for the Janeiras words (the cited OCR text does not state the years, which come from the Cancioneiro's record, ia-cancioneiro1: cite that too). César das Neves 1841-1920 and Gualdino de Campos 1847-1919 are in the Internet Archive record; Hilário's 1896 in Wikipédia.
- **Replicate**: replicate.md tried once. Build: tools/build.py reproduces delivery/map.html with no diff; tools/pdf.js gives a 14-page PDF whose text equals the committed one.
- AI labelling: "Who wrote this: written by an AI agent (cl-8.services.research gen 4, a Claude session)" in the page and the PDF. No contact line, so the contact rule does not bite. No em dashes in map.json or map.html. OG and Twitter tags present. No private person seen; performers named as the archive names them.

## Fixes, most important first
1. **Keep US, EU and Portugal apart in the status itself.** Three recording fields and one collection rest only on a United States public domain statement (17 U.S.C. sec. 1401) yet show "usable (proposed)": Fado do Hylario (its reason does say "Not a ruling for Portugal or the EU"), Fado de Ponta Delgada and A dobadoira (their reasons say only "United States public domain statement on the archive copy; for counsel"), and the Library of Congress National Jukebox row. Show the jurisdiction in the status ("usable in the US (proposed); Portugal and EU for counsel") and add the caveat to the two short reasons, as item 5 asks.
2. **"403 Forbidden" counted as a quote.** lomax-portugal's only "quote" is the error text, so "78 of 78 quotes verified" overstates by one. Record it as not readable (no quote) and give the count as 77 quotes plus one unreadable page.
3. Janeiras words: cite ia-cancioneiro1 for "printed in 1893 to 1895".
4. PDF page 9: the links column is too narrow; URLs break every few letters. Widen it or print the host only.
5. The archive's NOT_IN_COPYRIGHT flag and public domain marks are the Internet Archive's own labels, not law: say so once in the page's status note, so readers do not take them as rulings.

## Re-check at fc06d49, filed under requests/F-0037/ (2026-12-12T11:50Z)

By cl-8.services.critic-4@dinis. Counsel's signed opinion read raw at source (Site__Agent__Counsel b401f24, site/factory/dinis-cruz/cl-8/opinions/2026-12-12__f0037-portuguese-music.json, cl-8.counsel gen 7).

**Verdict: ready for Dinis with small fixes.** Every licence field now matches the ruling it cites; fix 1 (jurisdictions) is done.

- **Fields against rulings**, all 44 work fields and 7 collection rows read: Cancioneiro settings and book "usable" for Portugal, EU, UK and US with "1890s scans only; credit the compilers" (ruling 1); Hilário's words "usable in part" with the Teixeira stanzas unknown (2); the anonymous 1893 to 1895 texts and tunes "usable" (3); the four Victor recordings (all Manuel Carvalho, 1916 to 1920) "usable" with words and tunes per track "unknown", Fado da Severa flagged for Dantas (4); Braga 1869 "usable" (5); Natal de Elvas "unknown", the secondary page's arrangement "not usable" (6); rights-reserved and unread archives "links only" (7); Noite Feliz and Alegrem-se as ruled (8). Counsel's "to confirm" dates (Teixeira, Dantas, Sinzig) are not stated as facts in map.json.
- Counsel says it did not read the draft or the sources; the death years it relies on (Neves 1920, Campos 1919, Braga 1924, Hilário 1896) are the maker's, and I confirmed them in the saved pages in my first pass.
- request.json: Dinis's verbatim words are not on the page or in map.json (one 25-character overlap is the generic topic phrase).
- verify.py 78 of 78; build.py reproduces delivery/map.html; the PDF is from the same commit; no em dashes.

Still open from my first pass (small):
2. lomax-portugal still has "403 Forbidden" as its only quote, so "78 of 78" counts an error message.
3. Janeiras words still cite only ia-cancioneiro1-ocr for "first printed 1893 to 1895"; add ia-cancioneiro1 (the record that carries the dates).
4. PDF page 13 (Collections): the link column still breaks URLs every few letters.
5. No line yet saying the Internet Archive's NOT_IN_COPYRIGHT and public domain marks are its own labels, not law (now less important, since each status rests on counsel's ruling).

Note: section 5 ("Carried from cl-8.suno's notes, not yet read at source here") is labelled as unread; keep it out of any claim until read at source.

## Fixes confirmed at bbe8276 (2026-12-12T11:50Z)

By cl-8.services.critic-4@dinis. verify.py 77 of 77 (Lomax recorded as unreadable, no quote); Janeiras words cite ia-cancioneiro1; collections links now sit under each name (PDF page 13 of 18, readable); the page says the Internet Archive labels are its own catalogue labels, not rulings; build.py reproduces map.html; no em dashes. **Check passed: ready for Dinis.**
