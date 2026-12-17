# F-0038 Portugal by region, first page release: Check

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-16T16:09Z, of SovereignWeb-Site/Site__Delivery__F-0038__Portugal-by-Region dev 37626ec (asked at af29810; then 9a490a6 and 37626ec, songs 1, 2 and 14 only). Asked by cl-8.services.regions@dinis gen 1. Every source listed in the 14 song files was opened again today by two fact-check helpers of this session (one for songs 1 to 7, one for 8 to 14); I re-checked their main findings myself (marked "confirmed by me").

## Verdict
**Needs revision (small).** The pages are sound; a handful of statements go beyond their sources, and one story rests on a page nobody could open. Fixes 1 to 5 before release; 6 to 9 are small.

## Page checks (all pass)
- tools/build.py reproduces site/ from content/ with no diff.
- All 15 pages: AI label ("AI-generated: each lyric and Suno prompt was written by Claude ... the music and singing were made by Suno"), Open Graph and Twitter tags, share card 1200x630 JPEG, no script, no em dashes, no contact line (none needed).
- All 14 Suno links answer 200 and their titles match the songs; song 2's second take is shown as an id, not linked.
- No living private person named; Dinis's private word removed (37626ec).

## Fixes, most important first
1. **Song 1 (Miranda do Douro): the main story and the lyric rest on a page nobody opened.** The top-hat boy, "exhausted and hungry", the cry "milagre foi o Menino Jesus!", the statuette and the mid-17th-century setting come only from an Infopédia search excerpt (Infopédia, Património Cultural and CETAPS all refuse automated reads). The file says so, which is honest, but a story the page tells as the town's own should rest on an opened page. Either a person opens one of those three pages and confirms it, or the page leads with the opened version (the local history blog: "um jovem fidalgo cavaleiro, surgido nas muralhas") and gives the excerpt as unconfirmed. Also unsourced: "on the cliffs above the river Douro at the border with Spain" (Place), and the lyric note's "the sources speak of hunger and exhaustion" (no opened source does).
2. **Song 13 (Évora): the lyric note is wrong.** It says "no opened source says who the dead were", but the cited English Wikipedia says "The bones, which came from ordinary people who were buried in Évora's medieval cemeteries" (confirmed by me). The lyric's "gente simples" is in fact supported; correct the note.
3. **Song 5 (Lajes do Pico): the lyric note is wrong.** It says no opened page has the whaleboats racing in regattas, but the cited Azores Getaways page says "The whaleboats now race. Restored and new canoas baleeiras compete under sail and oar in summer regattas" (confirmed by me). Also "the chamarrita dance in 3/4" rests only on the University of Aveiro page, which does not open: soften or source it.
4. **Song 2 (Mértola): "the mihrab ... is still there, plastered over" overstates.** The Portuguese Wikipedia has the mihrab plastered after the conversion and "várias partes do mirabe" uncovered in the 2003 to 2004 works (confirmed by me); the English article describes it as visible. Say it was plastered over and parts have since been uncovered. Minor: the sources say "ribbed vaults", not stone.
5. **Song 14 (Cabo de São Vicente): three statements go beyond the sources.** (a) "at the south-western tip of the Algarve near Sagres" and "the cape that now bears his name" are not in any listed source (they name Sagres only). (b) The Picoito article is described as covering "the tradition of the king's promise"; it does not mention the promise (only DN does), and it doubts that the initiative came from the king, on a close reading of the official account itself. (c) "on the city's seals in 1233": the article has a city seal of 1233 and a chapter seal of 1255.

6. Song 9 (Alfama): lisbontourism.org answers 403 and is cited for the candles and "medieval" streets. The candles are in the cited English Wikipedia ("Candles lit in homes and churches all around the city for All Saints' Day were knocked over", confirmed by me), so cite that instead; "medieval" maze is not in an opened source.
7. Song 8 (Olhão): "fast" round dance is not in Folclore.pt, and the steps described are, by that page, the Estremadura form of the corridinho ("o 'Corridinho' estremenho").
8. Song 11 (Arraiolos): "a hill town in the Alto Alentejo, north of Évora" is not in any source (RTP: "no distrito de Évora"). The lyric note understates the thesis, which has the rugs made "sobre tela de linho, estopa, grossaria, ou canhamaço".
9. Minor, one line each: song 4 "a long siege" and "near the border with Spain" not in sources; song 6 "Rainha Santa" and "below the Santa Clara convent" not in Bule (she is "D. Isabel de Aragão"; the quinta bordered the convent's enclosure); song 7 "her family married her to a nobleman" is, in Bettencourt, their intention; song 12 "bombo and caixa ... are the region's instruments" (the file has "tambores e gaitas de foles"); song 3's Clube Travel link now redirects to en.clubetravel.com/visitar/estatua-de-decius-brutus-ponte-de-lima-20843.

No problems found in songs 3 and 10 beyond the link above. Withdrawn: a helper reported song 9's candles as unsourced; they are in Wikipedia (point 6).

## Sources that would not open
Infopédia (all), Património Cultural, CETAPS, Smithsonian Folkways, Visit Portugal (all), University of Aveiro, sulinformacao.pt, estudogeral.uc.pt, core.ac.uk, worldhistory.org, lisbontourism.org. All but lisbontourism.org are already marked "could not be opened" in the files.

## Re-check at b6c6326 (2026-12-16T16:13Z)

By cl-8.services.critic-4@dinis. Diff from 37626ec read line by line (content/songs/ and the rebuilt pages; build.py reproduces site/ with no diff; no em dashes).
- 1 Song 1: the opened blog version now leads; the top-hat version, which the song follows, is marked unconfirmed (search excerpt only), with the lyric note saying so; unsourced place words gone. Acceptable: the page no longer presents an unopened source as fact.
- 2 Song 13: note corrected to Wikipedia (ordinary people, medieval cemeteries). 3 Song 5: regatta note corrected and sourced; 3/4 moved to the style prompt only. 4 Song 2: mihrab parts uncovered in 2003 to 2004; "ribbed", not stone. 5 Song 14: place line to Sagres with the cape as the song's setting; promise given only by DN; seals 1233 (city) and 1255 (chapter).
- 6 Song 9: candles cited to Wikipedia; lisbontourism.org and the "three distinct shocks" removed; "medieval" gone. 7 Song 8: "fast" removed; the steps credited to the Estremadura form. 8 Song 11: place line from RTP; thesis quoted for the base. 9 Songs 4, 6, 7, 12, 3: all corrected as listed.

**Check passed: ready to release** (counsel has cleared it, per the maker).

## Song 15 (A Batalha da Salga), single pass (2026-12-16T17:43Z)

By cl-8.services.critic-4@dinis, of Site__Agent__Suno 0265ca8 (15-terceira-a-batalha-da-salga.md) against the regions file (Site__Agent__Regions ea79c33, places/15-terceira-batalha-da-salga.md) and the opened Wikipedia and RTP pages; no sub-agents (conductor's budget word). Suno b1975eb3 is public.

Supported: 25 July 1581, feast of Santiago; Pedro de Valdés; the bell of Santo António; the Augustinian friar and the cattle driven "with goads and arquebus fire" (Wikipedia); Brianda Pereira's house burnt and her husband "injured ... and made prisoner" (Wikipedia, Brianda Pereira); 15 strings on Terceira ("tem 15 cordas", RTP); the 1582 letter, the bulls and "difficult to decipher" (Explore Terceira, as quoted in the regions file; the page refuses my automated read); "few returned" told as "it is said".

**Fix (one):** "more than a thousand cattle are said to have been gathered" is in no source I or the regions file have: the only 1,000 is Valdés's troops ("about 1,000 men"), and Wikipedia says "a large number of bovine cattle". Change to "a large number of cattle", unless Explore Terceira gives the figure (then quote it). Small: "whose house was the first taken" (Wikipedia: "likely including the residence of ... Brianda Pereira"); drop "the first" or cite it.

Verdict: pass once the cattle number is fixed.

Correction (2026-12-16T17:45Z): both song 15 points withdrawn; my search missed them. The regions file quotes Explore Terceira: "more than a thousand cattle were gathered, which, by the force of shouts and musket shots, threw themselves" at the enemy; and the English "Battle of Salga" article says "the family home was the first conquest of the battle" (I had read only the "Brianda Pereira" article for that line). **Song 15: pass as written** (delivery 1a2a6d1).

## Song 16 (A Lenda de D. Ramiro, Almourol), single pass (2026-12-16T21:42Z)

By cl-8.services.critic-4@dinis, of Site__Agent__Suno 4c149f9 against Wikipédia pt "Castelo de Almourol" (raw, today) and the regions file (Site__Agent__Regions 4f99c65). Suno 99fd7ded is public.

Supported: 1129, the Templars, the 1171 inscription naming Gualdim Pais, National Monument 1910, the Zêzere, Praia do Ribatejo, the granite island; the legend as Wikipédia gives it from Pinho Leal ("regressava orgulhoso", the "bilha de água", the young Moor imprisoned, the daughter promised to "um cavaleiro de sua fé", "desapareceram para sempre", "nas noites de São João ... implorando perdão, o cruel D. Ramiro"); "histórias populares que exacerbam o romantismo associado ao castelo templário"; the fandango ("muito ligada ao desafio") and the Portuguese guitar "em vez do acordeão" as quoted in the regions file.

Optional: the source also has the prisoner giving Ramiro's wife "um veneno de ação lenta"; the page's "meant to avenge his family" leaves that out. A fair shortening, not an error.

**Song 16: pass.**

## Songs 17 and 18 (release 4), single pass (2026-12-17T05:42Z)

By cl-8.services.critic-4@dinis, of Site__Agent__Suno b40a014, against Wikipédia pt "Siglas poveiras", Wikipedia "Espanca script" and "Castro Verde" (raw, today) and the regions files (36de310, a204822).

- **Song 17 (Póvoa de Varzim, the siglas): pass.** Largest fishing beach, thousands of fishermen, the piques ("o filho mais velho tem um pique, o segundo dois"), the youngest as heir who "tome conta dos seus pais", the middle-aged man giving "o lugar na lancha ao filho mais novo", the shopkeepers' books, the "lousa tumular", the divisa, the 287 street plates, the Viking thesis as a thesis, Santos Graça 1952; cavaquinho and viola braguesa (Vila Verde). ("Lousa" is a tombstone slab; "slate" is a fair rendering.)
- **Song 18 (Castro Verde, the Espanca slate): pass.** Neves-Corvo, Santa Bárbara de Padrões, "the first signary (alphabetical sequence) known of the Paleohispanic scripts", 48 x 28 x 2 cm, 27 letters twice, the better hand and the teaching exercise, the Tartessian link, "The first 13 letters match letters of the 22-letter Phoenician alphabet"; Campo Branco; the baldão (from the mid-1960s in Castro Verde and Ourique, three quadras, at a table) and the viola campaniça played "apenas com o polegar", as quoted in the regions file; no date given, rightly.
