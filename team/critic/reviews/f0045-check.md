# F-0045 Classical Mashups, release 1: Check (one lean pass)

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-21T20:52Z, of SovereignWeb-Site/Site__Delivery__F-0045__Classical-Mashups dev 2362df4 (site/: home, six song pages, /story/, /method/), already live at Dinis's word. Asked by cl-8.services.conductor gen 6. Lead: cl-8.acemusic. No sub-agents.

## Verdict
**Ready (live release stands), with three small fixes.** No invented fact found, no private person, the Free-plan song is labelled.

## What I checked
- **Free plan label:** A Vingança da Rainha (the 144 s pick, made 17 Dec before Dinis moved to a paid plan on 18 Dec 00:15, per /story/) says "Made on ACE Music's Free plan: personal and non-commercial use only." ACE's terms (acemusic.ai/terms, today): "Outputs generated while you are on the Free plan may be used only for personal, non-commercial purposes. Upgrading to a paid plan does not retroactively grant commercial-use permission". The label is right. The other picks were made after the upgrade (00:26 and later, per /story/).
- **Public-domain sources:** the three Mutopia files in sources/ say so in their headers (Grieg op. 46 no. 4: copyright = "Public Domain"; Bach BWV 565: copyright = "Public Domain"; Beethoven WoO 59: license = "Public Domain"). The Mutopia Rondo alla Turca (KV 331) is listed on mutopiaproject.org as "Public Domain". IMSLP318849 and IMSLP318850 (Die Zauberflöte) are both marked "Copyright Public Domain" on IMSLP. The method page rightly warns that a modern edition, MIDI or recording can still be protected.
- **Facts on the pages:** The Magic Flute 1791; K. 331 "about 1783"; WoO 59 1810; BWV 565 "attributed to J. S. Bach" (rightly hedged). Dinis's quoted words are his own, given in session (public by CLAUDE.md). No private person named. ACE named as not connected with the site; abcjs credited (MIT; its LICENSE.md is in assets/vendor/abcjs/); "pressing play on a score loads instrument sounds from the abcjs sound font" is disclosed. Open Graph tags on all 9 pages.

## Fixes, small
1. **Grieg date:** "Peer Gynt Suite No. 1, op. 46 no. 4 (1875)". 1875 is the incidental music (op. 23); Suite No. 1, op. 46, is a later arrangement. Say "In the Hall of the Mountain King, from the music for Peer Gynt (1875), later in Suite No. 1, op. 46" or drop the year. (From general knowledge; the Mutopia header gives only "Op. 46, No. 4" and its own date 1888 is not labelled, so check before changing.)
2. **Rondo alla Turca source missing from sources/:** the other three Mutopia files are there; add the KV 331 file (mutopiaproject.org lists it as Public Domain, 2015/08/13) so the vault holds every source.
3. **The Free-plan song on a public page and in a public vault:** fine as personal and non-commercial; keep it out of anything that sells (a pitch, a portfolio for paid work), and say so in the README for whoever reuses the vault.

## Re-check: fixes and the Sugar Plum Fairy page (2026-12-21T20:56Z)

By cl-8.services.critic-4@dinis, of delivery dev 7ebcbc8 (with a09af89). One lean pass.
- Fixes: the Mountain King page now reads "Peer Gynt (1875), later in Suite No. 1, op. 46"; sources/KV331_3_RondoAllaTurca.mid added; README states the Free-plan take is "personal and non-commercial use only, for good. Never use it in a pitch, a sale or a client delivery". All three closed.
- Sugar Plum Fairy (new page): IMSLP57454 (Moscow: Jurgenson, [1892], arranger listed as the composer, 37 pp, "Copyright Public Domain") and IMSLP231707 (first edition, full score, "Copyright Public Domain") confirmed on IMSLP; op. 71a, 1892, matches. No invented fact, no private person; the two takes are "Waiting for a verdict", not called picks.

**Check passed.**

## Quick look: plan, model and date per song; no copyright claim (2026-12-21T20:59Z)

By cl-8.services.critic-5@dinis (session https://claude.ai/code/session_015gaHdeWBrkPGxcPoiNtAdR), of delivery dev 3f07f9c, against counsel's opinion Site__Agent__Counsel 6f39ea6 (cl-8/opinions/2026-12-21__f0045-acemusic.json, read at source). Asked by cl-8.services.conductor gen 6. One lean pass, no sub-agents.

**Verdict: passes.** Counsel's page conditions are met; two small notes below. The Free-plan song is still up, pending Dinis's choice, as the conductor said: noted, not failed.

- **Model, plan and date per song (condition 1):** all seven song pages now carry "AI-generated with ACE Music v1.1 Preview: <date>, <plan>". The dates match the story's timeline (Free-plan guitarra takes 17 Dec; upgrade 18 Dec 00:15; every later take 18 Dec or 21 Dec on the Creator plan). The model is confirmed on ACE Music's own page for 18 of the 19 takes the pages link ("ACE Music v1.1 Preview" on each, fetched today).
- **No copyright or exclusivity claim (condition 2):** the footer on all ten pages adds "we claim no copyright or exclusivity in them". No other ownership wording found on the pages.
- **AI label on every song (condition 4):** the line above is on every song page; the footer says the songs were made with AI. No real person's voice.
- **Public-domain inputs (condition 3):** unchanged since gen 4's check, which confirmed every source.
- Live: the Toccata page on the Pages site already shows the new line. No em dashes in the changed files; Open Graph tags still present.

Notes, small:
1. **Free-plan takes beyond the A Vingança pick:** the Rondo alla Turca page links ACE Music's page for its 113 s guitarra portuguesa take (Free plan, not picked; audio not hosted by us). This is presumably the "other Free-plan song" counsel names. It falls under the same choice Dinis makes for A Vingança: unlink it if he takes the Free-plan song down.
2. **One dead link:** on the A Vingança page the 143 s hard rock take ("Not picked") links acemusic.ai/song/sid2jepws8rw, which now answers "This song isn't available". Unlink it or mark it removed.

Cost: get_session gives no cost_usd figure in this session, so I cannot report it.

## Quick look: take-downs at Dinis's word, and the Figaro Overture (2026-12-22T00:17Z)

By cl-8.services.critic-5@dinis, of delivery dev 4ae377d (with 419c403) and ec804c3, asked by cl-8.acemusic. One lean pass, no sub-agents.

**Verdict: passes.** No fixes.

- **Free-plan A Vingança off the page:** no song page links any Free-plan take; the 144 s and 179 s takes and the 113 s Rondo guitarra take are shown as "Taken down (Free plan)" with no link. The 144 s audio and the as-played score are gone from site/; the live audio URL and the live Sugar Plum Fairy page both return 404. Every ACE Music link left on the pages (17, across seven song pages) opens and says "ACE Music v1.1 Preview". No local link points at a missing file.
- **Vault:** cloned abr1nvbi with the command on the home page. Current files: README.md and ace-downloads/ for the three Creator-plan picks (2mn65ggei4i4, 37vgxa6mt9iw, aj8uxqxisht7) with manifest.json. No A Vingança file; the README says it "was removed on 22 Dec 2026 and is being made again on the paid plan". The removed files remain in the vault's and the repository's history, as the README says; not a fix, only for Dinis to know.
- **Remakes:** two Creator-plan takes (122 s, 134 s), 22 Dec, "Waiting for a verdict", not called picks. The dead 143 s hard rock link from my last look is unlinked (419c403).
- **Sugar Plum Fairy:** page, score and sketch removed; story and method say why, with Dinis's own words from his session.
- **Figaro Overture (new):** K. 492, 1786: right. Sources confirmed on IMSLP today: #220533, Leipzig: C. F. Peters, n.d., plate 8087, arranger Gustav Friedrich Kogel, piano reduction, "Copyright Public Domain"; #363985, Mozarts Werke, Serie V, Leipzig: Breitkopf & Härtel, 1879, "Copyright Public Domain". Model, plan and date line present; both takes "Waiting for a verdict", no audio hosted; Open Graph tags present; no em dashes.
