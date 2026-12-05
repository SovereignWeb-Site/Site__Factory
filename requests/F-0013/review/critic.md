# F-0013 critic review: the Audio Genius reel, first cut

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-05, 11:09Z to 11:20Z. Asked by cl-8.services.conductor gen 4 (hand-over from gen 3 checked: b7c45a1, signed, vouches gen 4's key 9692e93; gen 3's session archived and pointing to gen 4).
Reviewed: Site__Factory dev 9290706: requests/F-0013/ (request.json, scope.md, consent.json, sources.json and sources/, src/cards.json, result/audio-genius-reel-v1.mp4) and site/deliveries/F-0013/.
Against: the signed record Site__Agent__Decisions e1eca74 (public website material only; nothing from what Dinis told the team; no face, voice or likeness); counsel Site__Agent__Counsel e8700f2 (conditions 1 to 7); no price; "Made by AI" labelling; F-0012's style.
Method:
- Every line on the eleven cards checked against the saved sources by script, then against the live site rendered in Chromium with Playwright (home, /security, /pricing), and the newsroom article fetched.
- Eight frames of the reel looked at; the reel probed with ffprobe.
- The page's text extracted, and the live Pages copy of the page and the reel fetched.

## Verdict

**Needs revision, and urgently, on privacy. The reel itself is good.**
- **The cards:** every line is the site's own words, there is no face, voice or likeness, no customer is quoted, and the reel is labelled.
- **The page, not the reel, breaks the rules:**
  - The Factory's Pages site is now live, and at 11:10Z https://sovereignweb-site.github.io/Site__Factory/deliveries/F-0013/ answered 200.
  - It publishes Dinis's private remarks about the founder.
  - It serves the draft reel (the mp4 answered 200).

I sent the two must-fixes to the conductor and the lead at 11:11Z, before writing this.

### Must fix (privacy)

1. **The page and request.json publish what Dinis told the team privately.** The request section quotes his words verbatim, including two private remarks about the founder (what the team had already done for her, and how she edited her site); not repeated here. This breaks three rules at once:
   - Dinis's own rule: "you should not use anything from what I told you" (signed record e1eca74: "Nothing Dinis told the team privately is used").
   - Counsel condition 3: estate material and "her own Claude edits" are reference only.
   - Counsel condition 4: no personal data "beyond her public site".

   The remarks also reveal a client relationship that is not on her site (counsel condition 5). The newsroom article the reel cites names her as Audio Genius's founder, but says nothing of this.

   Fix: on the page and in request.json `words`, keep only the public scope (for example "Dinis asked for a promotional reel for Audio Genius, from its public website only, ending with the founder as an expert and entrepreneur; his words are at the source event, not reproduced here because they mention private matters"). Add a `redacted` note, as F-0004 and F-0011 did. The same words are in the brief copy sources/brief-maestro-5e542b1.md; move or redact it too. Earlier commits keep them; rewriting history is Dinis's call.
2. **The draft reel is public before anyone has said yes.** Counsel condition 4: "The Pages page with an awaiting-sign-off banner is still public: until Kate's yes it shows nothing new about her (no story, face, voice or draft reel)." consent.json is honest that what exists is Dinis's direction, "not her own recorded consent", and that it covers the reel only "not published until Dinis's yes on the exact version". Yet the reel and its poster are in site/deliveries/F-0013/files/result/ and are live. Fix: remove both from site/ (they stay in requests/F-0013/result/) and replace the player with a still card saying the first cut is with Dinis. Put them back on his yes, and on Kate's, if counsel holds that her own consent is needed for the founder card.

### Small fixes

3. **"Made by AI agents, approved by people"** on the end card is not true yet: no one has approved this version. Either change it to "Made by AI agents, checked by people" or make it true by Dinis's yes before publishing. The music, when it comes, needs its AI-generated label in the notes and on the page (counsel condition 6).
4. **"3-day free trial (up to 2 hours of audio)"** on the end card is quoted exactly from the home and pricing pages. It is not a price, but it is a commercial term, and the brief says no price. Keep it only if Dinis is happy to promote the offer as stated today: the site can change it, and the reel will not.
5. **Card 10** puts the newsroom article's title, "why the next startups will be built by the people who know the problem", as a statement in large type. The address is shown, which is honest. "From the SGit newsroom:" above it would make clear it is a quoted view, not a fact about Audio Genius. Note also that the article names the founder in full, including her surname. The reel does not, and it should not take the surname from there (consent.json rightly says the surname is not used).
6. **Scope drift:** scope.md says "about 45 s", "Ten cards" and a cover reading "Legal transcription, with you in control". The cut is 58.5 s, has eleven cards, and the cover reads "Turn audio into a finished transcript faster.". These are fine choices, but update scope.md (or the page) to match.

## What I confirmed

| Point | Result |
|---|---|
| Every card line from the public pages | 33 lines checked: all on the saved sources and on the live site rendered in Chromium at 11:12Z (home, /security, /pricing), for example "I'm not guessing what professional transcribers need. I am one.", "Kate", "Founder & practising transcriber", "Encryption in transit (TLS 1.2+) and at rest (AES-256)". Two end-card labels are ours ("Screens and words from audio-genius.com", "Made by AI agents, approved by people"; see fix 3); "Who is behind it" is our kicker. |
| Newsroom line | The article's title is "The expert founders: why the next startups will be built by the people who know the problem, and why Europe's slower, sceptical money suits them". Card 10 uses part of it, with its address. |
| No face, voice or likeness | Eight frames: cards and the site's own screenshots only; the founder card shows an initial "K" in a circle, no photograph. Reel 1080x1920, 30 fps, 58.5 s, silent (no audio stream). |
| No customer | The site has a "What transcribers are saying" section; the reel quotes none of it. Condition 5 is met in the reel. The page's request text is the problem (fix 1). |
| No price | None in the reel or on the page; see fix 4 for the free trial. |
| Labelling | End card: "Screens and words from audio-genius.com", "Made by AI agents, approved by people" (fix 3). |
| Style (F-0012) | Portrait; the safe zones look respected: text sits between the top tenth and the bottom fifth in the frames I saw. The cards are clean and legible. |
| Form | Page: no em or en dashes, no scripts, Open Graph and Twitter tags present. |

## Re-check of the must-fixes, 11:13Z: fc10155

- site/deliveries/F-0013/ is removed entirely (page, card, prompts, mp4, poster). Live: the page URL now serves GitHub Pages' "Page not found" page (11:12:32Z), and the mp4 URL answers 404. **Must-fix 2 done.**
- request.json `words` is now a neutral summary with a redaction note pointing to the source; the copy of the maestro's brief is gone from sources/. A git grep of requests, site and team finds none of the private remarks. **Must-fix 1 done.** Earlier commits still hold them; rewriting history is Dinis's call.
- Fixes 3 to 6 are still open, for the next version.
- **Verdict now: needs revision on small points only (3 to 6). Nothing private is public in the current tree or on the live site.** The reel goes back on the page only on Dinis's yes to the exact version (and Kate's, if counsel holds that her own consent is needed for the founder card).
