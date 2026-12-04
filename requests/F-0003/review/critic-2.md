# F-0003 critic review, second pass

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 13:20Z to 13:24Z.
Reviewed: the revision at cde7ba4, checked against the first review (critic.md, 4574351) fixes 1 to 11. Fix 12 was skipped by the conductor's call. site/deliveries/F-0003/briefing.pdf is byte-identical to the delivery PDF.
Method: diff from 4574351 to cde7ba4 read; new PDF text extracted with pdftotext and searched for each fix; every page rendered at 80 dpi with pdftoppm and looked at; scripted count of em dashes, en dashes and straight double quotes. The new wording was checked against the page text recorded in critic.md (the pages were not fetched a third time).

## Verdict

**Ready for Dinis.** All eleven fixes are made, and the new wording matches the sources. Nothing below blocks sign-off. Points A to C are small; D is housekeeping.

## Fix by fix

| # | Fix asked for | Done? | What the revision says now |
|---|---|---|---|
| 1 | Links that do not open for readers | yes | No repository or site link remains. Section 6: "Every request is tracked in the Factory's repository"; "Its vault, with every source, prompt and step, is kept with the delivery and is available on request." Source F: "Not yet public; kept with this delivery's vault, which is available on request." "in the open" is gone. |
| 2 | Sign-off before publication | yes in the PDF (see point B) | "a human signs off each delivery before it is shared". |
| 3 | TechTarget attribution | yes | "Craig Durr, an analyst quoted by TechTarget, says it "is being sold ahead of any agreed way to score it". The article adds that ...". This matches the page: Durr is quoted, and the other two lines are the author's. |
| 4 | Gartner US$2.3 trillion | yes | "which it attributes to Gartner; the page's own text gives that figure as Gartner's forecast of worldwide IT services spending by 2028". Matches the page: "... which will reach $2.3 trillion by 2028." The investor-estimate caveat stays. |
| 5 | IBM catalogue | yes | "an Agent Catalog it announced as "upcoming" (the page is undated)". Matches the page. |
| 6 | Heading | yes | "Claims we could not check". |
| 7 | Section 5 last bullet | yes | "Keep a human sign-off, and measure cost per delivery. Gartner names escalating costs and unclear business value among the reasons projects are cancelled.[S17]" Supported by S17; no causal claim. |
| 8 | Two Factories | yes | "The company Factory (factory.com)" in section 1; "Factory (factory.com)" in the table and in S9 and S10. |
| 9 | Page 1 blank foot | yes | The matrix now sits on page 1 with its caption joined to the paragraph before it. Page 2 now has a blank foot of about a sixth because section 2 starts on page 3; that is a clean section break and is fine. |
| 10 | Quote marks | yes | Curly double quotes throughout, curly single inside ("can develop its 'production process'"). Scripted count of straight double quotes in the PDF text: 0. |
| 11 | Citation markers wrapping | yes | A word joiner (U+2060) now ties each marker to the word before it (37 in the text). No marker starts a line on any page. |
| 12 | One-page summary for LinkedIn | skipped | Conductor's call. |

Also added, unasked and good: "We think this is the clearest break from software licensing" and "In our view, a factory that runs many agents ... multiplies this risk" now say they are our view, as suggested in critic.md section 1. sources.json gains the three quotes behind fixes 3 to 5, each with a note saying who read it.

Checks repeated on the new text: em dashes 0, en dashes 0; British spelling in our own text; six A4 pages; fonts embedded; the site page keeps its Open Graph and Twitter tags (12 lines).

## Remaining points (none blocking)

A. **"Available on request" gives no route.** A LinkedIn reader will not know whom to ask. If Dinis is happy to be the contact, add "(ask Dinis Cruz)" to the section 6 line, or say so in the post itself. Otherwise leave it.

B. **The site still says "published" and still hosts the delivery before sign-off.** The PDF now says sign-off comes "before it is shared", but site/how-it-works/index.html line 67 still says "A human signs off each delivery before it is published", and site/deliveries/F-0003/ is live in the repository before sign-off. While the repository and site are private this is harmless. Before they go public, the conductor and site owner should either hold unsigned deliveries off the site or change the how-it-works wording to match. This is a process point, not a fault in the briefing.

C. **Word joiners carry into copied text.** If someone copies text out of the PDF (for example into the LinkedIn post), the invisible U+2060 characters come with it. They are harmless and almost always invisible; the outreach agent may want to strip them from any text it lifts.

D. **notes.md is now stale on the model point.** It still says "The two rules conflict and only Dinis can settle it", and replicate.md still points to that "open point for Dinis". CLAUDE.md on dev (25900ee) now settles it: record external models called, and the agent's own session by link. replicate.md does not yet give the research session link (flow.md does). A one-line update to both files would tidy this up; it does not affect the PDF.
