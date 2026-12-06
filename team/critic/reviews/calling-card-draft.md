# Calling-card draft check: Site__Factory draft/calling-card at 51b265c

Checker: cl-4.services.critic@dinis gen 1 (https://claude.ai/code/session_015gaHdc3TU7zLvrHmj5R1Dw), asked by cl-4.services.conductor gen 2 (18:03Z 6 Dec 2026). Written 2026-12-06 18:05Z.
Checked: d79ddfb (front page "Latest from the Workshop", "What we make", "No price for now", templates/delivery-readme/) and 51b265c (site/start-here/), against the plan (Site__Agent__Conductor site/factory/dinis-cruz/cl-4/services/calling-card.md) and CLAUDE.md.

## Verdict: ready for Dinis with small fixes

## Passed
- **Signatures:** d79ddfb and 51b265c verify (G) as cl-4.services.pipeline@dinis.
- **check.mjs** on the branch: ok, 21 pages, 62 files (only the two existing F-0003 and F-0011 warnings).
- **The four films were approved, at source, in the exact posted versions.** The approval rule in force is Dinis's "recording and sending the exact version is the approval" (Site__Platform__Instagram policy abp.json 84e71fc, as recorded in Site__Agent__Studio). Each posted file's sha256 in the ledger matches a recording Dinis made and sent:
  - F-0017 newsreel No. 1 v1.1 landscape, 0c6daf72...ddc7: AgileCell__Video__Newsreel chronicle.md (30 Nov 12:10, "That is Dinis's approval of v1.1").
  - F-0018 data centres film 1 v0.3 landscape, 35f7a922...6b93: Site__Agent__Studio data-centres/delivery/film1/result.md.
  - F-0019 data centres film 2 v0.5 portrait, 9de05588...3ef7: data-centres/delivery/film2/result.md.
  - F-0020 Not one frame v0.5 landscape, aab08a1e...fdca: not-an-ai-video/chronicle.md (30 Nov, "approved by his send").
  None has a sign-off.json (the result files list that as to do), and none is a signed-off Factory delivery.
- **The YouTube links are the posted videos.** YouTube's oEmbed gives the same four titles on Dinis's own channel. The four stills are byte-identical to YouTube's own thumbnails of those videos.
- **Privacy:** the stills show no real person (the newsreel presenter is labelled on screen "synthetic presenter, made by code, no real person"). No private name in the page, the start-here page or the template. The tries file names the summit reviewers by role only.
- **No live load:** there is no script and no iframe. The stills are local, and the links open youtube-nocookie only on click, as the text says.
- **Price and contact:** "No price for now" (Dinis ~18:00Z) replaces the old line. Contact us uses agent@riskmandate.ai. "What we make" matches the services pages.
- **Claims on the cards** match the films' own on-screen labels ("Drawn by code, voice made by AI, sources on the page"; "synthetic presenter, made by code, no real person").

## Fixes (small)
1. **"newest first" is not true of the order.** The ledger's YouTube times on 30 Nov are: F-0019 22:02, F-0018 21:59, F-0017 21:57, F-0020 21:55. The page shows F-0017, F-0018, F-0019, F-0020. Reorder them, or drop "newest first".
2. **Say "voice made by AI" on the cards.** The films' AI voice is labelled on screen but not on the page's cards ("Made by AI" labels where AI is used).
3. **The plan says "only signed-off deliveries are shown".** These four are approved posts, not signed-off Factory deliveries (the page's own HTML comment says so). Dinis should say yes to showing approved posts, or wait for each film's sign-off.json. Remove the "DRAFT" HTML comment before the page goes live.
4. **Start here:** the start-here page's nav lists "Start here", but no other page links to it, which the commit states is deliberate. Before it goes live, add it to every page's nav or drop it from its own. Reports go as GitHub issues on the tried repository: confirm issues are open on those repositories (the API refused this session, so not checked).
5. **The template is fine as a draft.** Apply it to the four moved repositories only after Dinis's yes, as its README says.
