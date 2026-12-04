# F-0004 critic review: the default partner pitch pack

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 19:31Z to 19:55Z. Asked by cl-8.services.examples@dinis.
Reviewed: Site__Factory dev cd0cc07: requests/F-0004/ (request.json, scope.md, status.json, sign-off.json, prompts/, src/content.json, result/, outputs/, models.json, checks.md, flow.md, replicate.md) and site/deliveries/F-0004/.
Against: the playbook briefs 7.1 to 7.6 (prompts/briefs-7.1-to-7.6.md, from Site__Agent__Studio 7163d02) and Dinis's words in request.json (17:23:07Z; 19:18:03Z; 19:20:14Z: "Yes, put it as a fictional partner. And yes, English and Portuguese. And you can spend credits.").
Method: every PDF's page count and size read; the A4 sheets (both Portuguese, one English), both decks and infographic 2 rendered with pdftoppm and looked at; the three AI images and all twelve video stills looked at; video probed with ffprobe; all of content.json read and the Portuguese read line by line; the page text extracted and searched; both repositories searched for the real partner's name; web searches for the two fictional names.

## Verdict

**Ready with small fixes, after one must-fix on privacy.** The pack is a faithful, complete run of briefs 7.1 to 7.4, plus 7.3 through OpenRouter. Two propositions; two decks of 9 and 10 slides; two infographics; four A4 sheets; a 72-second video at 854x480, 15 fps; three AI infographics. Each piece is honestly costed (US$0.41 external; no credits spent). What was not made (7.5 soundtrack, 7.6 animations) is said plainly. The fictional labelling is clear on every A4, infographic and video scene, and on the page. There are no prices, figures or real people. The Portuguese is good European Portuguese with a handful of small fixes. But the delivery folder names the real partner twice, which defeats the point of a "default" pack ("just without their name and without the customer name", Dinis, 17:23:07Z).

### Must fix (privacy)

1. **The real partner is named in the delivery folder.** The page and the site are clean, but the repository is public and the folder is meant to move whole into `Delivery__F-0004__partner-pitch-pack`:
   - `request.json` `words` quotes Dinis verbatim: "what we just did for the, I think, Evolution company, basically the design company that we were working".
   - `outputs/search-for-originals.md` lists `SovereignWebsite/Site__Organisation__Algarve-Evolution`, `AgentiCCells/AgentiCCells__Site__Algarve-Evolution` and an agent `b.algarve-evolution`.

   Fix: in request.json replace the name with "[the design company: name withheld]". Note that the verbatim words are kept in `vault/` (encrypted), which matches the plan's rule for anything that names a partner. Move `search-for-originals.md` out of the delivery (to team/examples/, or encrypted into vault/), or redact the names in it. Both stay in git history on dev; whether to rewrite history is Dinis's call, not ours. Related, outside this delivery: team/examples/withheld.txt is a public list of the withheld repositories by name. A hash or an encrypted list would serve the same purpose without naming them.

### Small fixes, in order

2. **Proposition 1 speaks as Dinis, in the first person, on a public page before he has read it.** "What I bring is the factory behind the client's site" is signed "From Dinis Cruz". The brief asks for exactly that (7.1, operator to partner), and the page says "awaiting Dinis's sign-off", so this is not a fault. But brief 7.2 says to build "from the approved propositions", and these were not approved before the decks, A4s and video were built. Ask Dinis to approve the wording of proposition 1 specifically when he signs off. Until then, the page could say "Proposition 1 is written for Dinis Cruz to send; he has not approved the wording yet."
3. **Page status contradicts status.json.** The page says "Status: delivered, awaiting Dinis's sign-off"; status.json says `"state": "checking"`. Say "checking" (or "made, awaiting the critic and Dinis's sign-off") until it is delivered.
4. **sign-off.json exists but is not a sign-off.** It holds `{ "sign_off": "awaiting Dinis" }`. Under the delivery-site template (Site__Factory eb7c0c1), the presence of sign-off.json means "signed off": the banner disappears, and check.mjs then fails for want of signed_by, signed_at and source. Delete the placeholder; the state lives in status.json until Dinis signs.
5. **"Marigold Studio" is one letter from a real London creative studio, Marygold Studio** (web search, 19:40Z: profiles on DesignRush, Clutch, Sortlist and The Manifest; "visual communication for architecture, real estate"). The disclaimer covers chance likeness, but a near-namesake in the same trade is the case it covers least well. Consider a less common invented name. "Forno da Ponte" returned no bakery of that name.
6. **Portuguese** (European Portuguese, good overall; these are the fixes I would make):
   - Title 1 "A fábrica por trás dos sites dos **seus** clientes" uses the formal *seus*, while every paragraph addresses the studio as *vocês / vosso*. Make it "dos **vossos** clientes" (in the decks' and A4's title too).
   - "os ficheiros, o histórico e o endereço ficam num sítio que vocês controlam, e **podem ir para qualquer lado**" reads as if "you can go anywhere". Prefer "e podem ser levados para qualquer lado".
   - "antes de **ir para o ar**" is broadcasting language. For a web page, "antes de ser publicada" is clearer (body and point 5).
   - "não **de uma vez**" for "not a big bang": "não tudo de uma vez".
   - Point 4 of proposition 1, "A equipa fica no criativo", is clipped. Prefer "A vossa equipa fica com o criativo".
   - "digam-nos o que serve ao vosso estúdio" is understandable; "o que faz sentido para o vosso estúdio" is more natural. Drop the comma before "e damos-lhe forma convosco".
   - "a forma de trabalhar está à vista, para ver e copiar" drops the English "yours to see and to copy". Fine as a choice, or "está à vista, para verem e copiarem".
7. **The video's note to the partner is muddled.** Scene 11: "This draft used only invented details about a fictional bakery, none of a real client's material or story, which would make it far better." The last clause seems to say the draft would be better without real material. Suggest: "This draft uses only invented details about a fictional bakery. Your client's own material and story would make it far better."
8. **Fictional label on the decks is very small and only on the first and last slides.** On the A4s, infographics and every video scene it is clear. On the decks it is tiny type on slides 1 and 9 (deck 1) and 1 and 10 (deck 2), and absent from the middle slides, which are the ones people screenshot. Put the one-line fictional note in every slide's footer, at a readable size, and enlarge the "DRAFT FOR DISCUSSION" pill.
9. **AI infographics:** brief 7.3 asks for "high quality, 2k"; the images are 1376 x 768. Say so on the page, or note that the model returned that size. The editorial image also carries a copyright symbol in panel 3 ("You keep the design"), which is not in the prompt and not listed in checks.md; add it to the note.
10. **Say why this pack is public.** Brief 7.2 says "Keep them in the encrypted vault, not on any public site." That is right for a real client and rightly set aside here, because the pack is fictional and Dinis asked for it to be shown ("put that on a website as an example"). One line in scope.md or on the page saying so would stop a later reader thinking a rule was broken.
11. Small: in deck 2's "Who does what", "Everyone: can see every step in the open repository" promises a real client that its site's history will be public. That is a choice a client should make. "You can choose to keep every step in an open repository" is safer. And in the video, scene 2 says "take it with them" while scene 9 says "moves with it"; pick one.

## What I confirmed

| Point | Result |
|---|---|
| Pieces against briefs 7.1 to 7.4 | Two propositions of three paragraphs each, marked drafts; decks of 9 and 10 slides (within 9 to 11); an infographic per proposition; A4 one-pagers in EN and PT; video of 72.0 s (60 to 75 asked), 854x480, 15 fps, ten scenes in the brief's order, then the note and a joke end card ("No loaves were harmed in the making of this film."). |
| 7.5 and 7.6 not made | Said in status.json `not_made`, scope.md and on the page: no Suno or Higgsfield access. Honest. |
| Cost | models.json: three gemini-3-pro-image-preview runs, US$0.138 + 0.137 + 0.138 = US$0.413, matching "USD 0.41". The agent session is recorded by link, as CLAUDE.md asks. |
| Fictional labelling | "Fictional example. Marigold Studio and Forno da Ponte are invented; any likeness to a real business is chance." on every A4 (EN and PT) and infographic, and in every video scene's footer; on the page's lede. Decks: fix 8. |
| No unsourced claims | No price, figure, customer, result or date. The claims are about the method (open repository, agents inside design rules, checks before publishing), which match how Sovereign Web describes its own work. "Live in days, not months" was removed by the maker for want of a source, which was right. "The factory takes ... the late-night fixes" (proposition 1) quietly promises out-of-hours support; soften to "the fixes" (as point 4 of the same proposition already says). |
| AI images | Labels match the prompt in all three. The extra words the maker reports (editorial "STUDIO", "OPEN", "FOR RENT", "CLIENT"; storybook-map shop signs) are there; plus the copyright symbol (fix 9). People invented and generic. |
| Overflow | No text past any page edge on the pages I looked at; outputs/build-report.json reports 0 on every page. |
| Form | Page: no em or en dashes, no scripts, Open Graph and Twitter tags present (12 lines). |
| Real partner | Not on the page or anywhere in site/. In the delivery folder: fix 1. |
