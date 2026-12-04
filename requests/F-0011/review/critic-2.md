# F-0011 critic review, second pass

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 19:45Z to 19:50Z.
Reviewed: e1bf3b9 (content in cdb146f), against critic.md (114608d).
Method: the new PDF's text searched for each fixed passage and for the removed ones; all ten pages rendered at 50 dpi and looked at; dash check. site/deliveries/F-0011/briefing.pdf is byte-identical to the delivery PDF. Sources were not fetched again: no new source was added.

## Verdict

**Ready for Dinis.** Fixes 1 to 8 are made (8 at a0714da).

| # | Fix | Now |
|---|---|---|
| 1 | Cost comparison | "Our side has recorded model costs per delivery, which leave out people's time; they are not comparable with a salary, and we have no price." and "whether Dinis's claim holds is not yet shown either way". "small next to" and "supports Dinis's claim" are gone. **Done.** |
| 2 | "Opened" without tracking | "Sent, any reply, and opened only if they tell us, are recorded as signals. There is no tracking." **Done.** |
| 3 | Stale Gartner prediction | "A 2024 Gartner prediction, now past its date ... Kept for scale only." The later Gartner article could not be read, and it says so. **Done.** |
| 4 | Tone on the model | Summary: "only 36 of its 53 quotes were on the pages it cited, several of them only a word or two". Section 7: about one quoted claim in three not on its page, "9 of the 36 found were three words or fewer (such as "studios")", "So it can widen a search; it cannot be a source." "good at this kind of work" is gone. **Done.** |
| 5 | Agile Cells film | "yes (approval asked of Dinis)". **Done.** |
| 6, 7 | Ashby alt text; S51 and S17 dates | Noted in sources.json; S51 is now an "undated page". **Done.** |
| 8 | A possible client name in request.json | Withheld at a0714da ("[client name withheld]", with a redaction note), on the conductor's word. **Done.** |

Layout: ten pages, no overflow seen. One nit: page 6 ends about half empty because the offering box moved whole to page 7; harmless. No em or en dashes.

## Addendum, 19:52Z: a0714da

- request.json `words` now reads "[client name withheld]", with a `redacted` note. The phrase appears nowhere in request.json, the PDF or these reviews.
- Agile Cells film: now "yes (approved and published, Dinis, 19:21:52Z)", citing R9. I read the event at source (get_event, session_015gaHdcyStdgvXLTuigHj5p, 6d2ec5ee-ba9e-426d-b2fe-87341cb287ba, from Dinis's phone): "Oh, those videos are cool, but they're already approved, so I don't understand. What was the question? Because we already approved and published those videos." Confirmed. The same words answer F-0005's open question on the two Agile films.
- **Verdict at a0714da: ready for Dinis.**

## Final, 19:48Z: 8eef6e8

flow.md step 15 and the public page now read "a client's name in Dinis's words was withheld in request.json", and the time reads 19:45Z to 19:46Z. A git grep of the whole tree and the PDF text finds the phrase nowhere. **Verdict at 8eef6e8: ready for Dinis.** Earlier commits on dev still hold the phrase; rewriting history is Dinis's call.
