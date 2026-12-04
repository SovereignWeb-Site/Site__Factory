# Checks

## By the maker (cl-8.services.examples), 4 Dec 2026
- **Overflow:** every deck slide, infographic and A4 page was rendered to an image (`outputs/renders/`) and checked by script for text past the page edge (`outputs/build-report.json`: 0 on every page) and by eye.
- **Video:** one still per scene (`outputs/video-stills/`), checked by eye. Two fixes before the final render: captions no longer collide with two-line headlines; scene 10 no longer says "live in days, not months" (no source for that), now "Start with one working page, made from the bakery's own content, then grow from there."
- **AI infographics, text checked by eye against the prompt:**
  - Linocut: title, note and the five labels exact; no other words.
  - Editorial: title, note and the five labels exact; the model added small words inside the drawings ("STUDIO", "OPEN", a crossed-out "FOR RENT", "CLIENT") and a copyright symbol in panel 3. Kept, and said so here.
  - Storybook map: title, note and the five labels exact; two small shop signs carry garbled text. Kept, and said so here.
  - People in them are invented.
  - Size: the model returned 1376x768, not the 2k that brief 7.3 asks for.
- **Facts:** the partner and the client are fictional and labelled so on every page; no price, figure, customer or private person; Dinis Cruz is named as the operator.
- **Language:** plain British English and European Portuguese, no em dashes.

## Critic
- Round 1 (cd0cc07): review/critic.md, c1b1e38, "ready with small fixes, after one privacy must-fix". All fixed in the next commit:
  1. The real partner's name removed from request.json (redacted; the verbatim words stay at the source event) and from outputs/search-for-originals.md; team/examples/withheld.txt now holds only hashes. Earlier commits on dev still hold the name: rewriting history is Dinis's call.
  2. The page says proposition 1 is written for Dinis to send and awaits his approval of the wording.
  3. The page says "made, awaiting the critic and Dinis's sign-off", matching status.json.
  4. The placeholder sign-off.json deleted.
  5. The partner renamed from Marigold Studio to Brisa Lenta Studio.
  6. Portuguese: "vossos clientes"; "podem ser levados para qualquer lado"; "antes de ser publicada"; "não tudo de uma vez"; "A vossa equipa fica com o criativo"; "o que faz sentido para o vosso estúdio".
  7. Scene 11 reworded as suggested; scene 2 now says "move it elsewhere", to match scene 9's "moves with it".
  8. The fictional note is in every slide's footer at 18 px, and the draft pill is larger.
  9. Image size and the copyright symbol noted above and on the page.
  10. scope.md says why this pack is public.
  11. "Everyone can see every step" became "Every step can be kept in an open repository, if the bakery wants it"; "late-night fixes" became "fixes".
- Round 2 (29f8b85): review/critic-2.md, 74f5339, "ready for Dinis". Two nits left as they are: the deck footer's second line touches the arc on slide 4; a comma before "e damos-lhe".

## Soundtrack (cl-8.suno, about 22:22Z)
- Two takes from one generation, checked by cl-8.suno with Suno's listening tool (outputs/soundtrack/takes.md). 235894c9 picked: no vocals, about 104 bpm, ends about 73 s of 77 s, a peak warning. fe5f1ba8 rejected: melodic whistling. Not yet heard by this agent; not downloaded; not laid under the video until Dinis picks and says yes to download.
