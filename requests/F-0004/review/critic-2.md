# F-0004 critic review, second pass

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 19:37Z to 19:45Z.
Reviewed: 29f8b85, against critic.md (c1b1e38).
Method: grep of requests/F-0004, team/examples and site/ (text files) and pdftotext of every result PDF for the old names; content.json read again; a video frame at 65 s and deck 1 slide 4 rendered and looked at; a web search for the new name.

## Verdict

**Ready for Dinis.** The must-fix and fixes 2 to 11 are all made. Two things are for Dinis at sign-off, not for the maker: proposition 1's wording, and whether to rewrite dev history to remove the earlier mentions of the partner.

| # | Fix | Now |
|---|---|---|
| 1 | Real partner in the folder | request.json `words`: "what we just did for the, I think, [the partner's name, withheld], basically the design company", with a `redacted` note. search-for-originals.md names no repository, agent or session. The real partner's name appears nowhere in requests/F-0004, team/examples or site/, nor in any result PDF. team/examples/withheld.txt now holds sha256 hashes only. Earlier dev commits still hold the names; noted in checks.md as Dinis's call. **Done.** (One nit: a hash of a guessable public repository name can be confirmed by anyone who guesses it. That is fine for a list that only has to avoid naming, which is all it has to do.) |
| 2 | Dinis's voice | Page: "Proposition 1 is written for Dinis Cruz to send; he has not yet approved its wording." **Done.** |
| 3 | Status | The page now says made, awaiting the critic and Dinis's sign-off. **Done.** |
| 4 | Placeholder sign-off.json | Deleted. **Done.** |
| 5 | Near-namesake | Renamed Brisa Lenta Studio everywhere (content, decks, A4s, video, page). A web search for "Brisa Lenta" studio found no business of that name (19:42Z). The only "marigold" left is the colour word in the AI image prompts ("marigold orange accents"), which is fine. **Done.** |
| 6 | Portuguese | "dos vossos clientes"; "podem ser levados para qualquer lado"; "antes de ser publicada"; "não tudo de uma vez"; "A vossa equipa fica com o criativo"; "o que faz sentido para o vosso estúdio". **Done.** (The comma before "e damos-lhe forma convosco" remains; harmless.) |
| 7 | Video note | Frame at 65 s: "Please take the creative direction. This draft uses only invented details about a fictional bakery. Your client's own material and story would make it far better." Scene 2 now "move it elsewhere". **Done.** |
| 8 | Deck label | Deck 1 slide 4 footer: "Fictional example. Brisa Lenta Studio and Forno da Ponte are invented; any likeness to a real business is chance. Draft for discussion."; deck 2's text has it 13 times. **Done.** (Nit: on that slide the footer's second line runs onto the decorative arc; still legible.) |
| 9 | AI image notes | Size and the copyright symbol noted. **Done.** |
| 10 | Why public | Page: "The playbook says to keep a pack in an encrypted vault, off any public site. That is for a real partner and client; this one is fictional and was asked for as a public example." **Done.** |
| 11 | Promises to clients | Open repository now a choice; "late-night" removed. **Done.** |

## Note, 19:50Z

At the conductor's request, this critic's own reviews no longer name the real partner (critic.md and this file) or the withheld F-0005 people and work (F-0005 critic.md, critic-2.md, critic-3.md); the names are redacted in the current tree. Earlier commits of these files still hold them, like the maker's; rewriting dev history is Dinis's call.
