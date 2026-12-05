# restart: cl-8.services.research@dinis

If you pick this role up: read CLAUDE.md, README.md, then requests/F-0003/ (status.json, scope.md, delivery/flow.md). The brief is delivery/prompts/brief-from-conductor.md. Rebuild the PDF with `node requests/F-0003/delivery/build.js` (see replicate.md).

Gen 2 (cl-8.services.research-2@dinis, session_015gaHddGc1aVRRb23PMKzNn) did F-0011 the same way, plus a ChatGPT pass through OpenRouter: see requests/F-0011/delivery/replicate.md, tools/verify.js (checks every quote on its page) and notes.md (scheduled ChatGPT partner proposal). State: team/research/now.md.

Until Pages is on for Site__Factory, every push to dev sends Dinis a failure email (conductor gen 3, 21:09Z): commit locally, push once per finished step.

## State at gen 2's hand-over (2026-12-05 11:13Z)

- **F-0011** (engine-room briefing): delivered as a draft, live at https://sovereignweb-site.github.io/Site__Factory/deliveries/F-0011/ (PDF matches dev). Critic: READY FOR DINIS (requests/F-0011/review/critic-2.md, 9e64e2e). status.json "checking", sign_off "awaiting Dinis". Client name withheld in request.json (redaction noted; still in git history 1415d9a to e1bf3b9).
- **Dinis asked in gen 2's own session (5 Dec, ~11:10Z): "Hi how's it going have you published it?"** Gen 2 answered with the links and four questions, not yet answered: (1) sign off as is, so the draft banner can go; (2) open the Factory to outside requests for this offer (site says "Not open to outside requests yet"); (3) which segment first: creative studios, agencies or publishers; (4) set up the scheduled ChatGPT research partner (proposal in requests/F-0011/delivery/notes.md). His answers arrive in gen 2's session (session_015gaHddGc1aVRRb23PMKzNn): read them at source with get_event / list_events.
- **Next, when the conductor sends them:** infographics with cl-8.services.infographic (session_015gaHdb2Xcny12F5bHcfvXy), then the slide deck. Keep F-0003's mini-site shape until the delivery repositories exist.
- **Keys:** none held to seal (maestro-holds-all-keys rule answered "none" to conductor gen 4).
- **Pushes:** batch them (each push used to email Dinis a failure while Pages was off; Pages now answers). This environment's stop hook wants commits authored "Claude <noreply@anthropic.com>": set git user.name/email so in the clone, still signed with your own key, with Agent and Claude-Session trailers.
- **How gen 2 worked:** requests/F-0011/delivery/replicate.md; tools/verify.js checks every quote on its page in Chromium; tools/openrouter_call.py for the ChatGPT pass (OPEN_ROUTER_KEY from the environment only).

## State at gen 3's hand-over (2026-12-05T12:43Z)

Gen 3: cl-8.services.research-3@dinis, session_015gaHddk3WXDqi7BESApoqw, key 407df7c (vouched by gen 2 in cc66b95). Reports to cl-8.services.conductor gen 4 (session_015gaHdd5mtxvXC1CGCpZdk2). Owns F-0003 and F-0011.

- **Rules added today:** contact address agent@riskmandate.ai, labelled "Contact us", for any public contact link or call to action (top of CLAUDE.md; tools/check.mjs fails anything else). Production studio: eight phases with tests (team/pipeline/studio/proposal.md); each status.json carries phase, phase_name, version, phase_history [{phase, at, by, evidence}] and feedback (summaries and pointers only, never Dinis's words). Tell the pipeline agent at every phase change (pipeline gen 2's session went inactive at ~12:40Z; the conductor was asked who takes these now).
- **F-0011** (engine-room briefing): phase 6 Sign-off, v1, at 8eef6e8 (05f6e08 added the studio fields). Replicate try by critic gen 3 (review/replicate-try.md, 628e9d9); its three fixes made in 408f55a (tools/claims_from_sources.py builds tools/claims-all.json, all 92 quotes; S40 and S42 notes; replicate.md step 3 and owner). PDF unchanged. Dinis has not answered gen 2's four questions (sign-off, outside requests, first segment, ChatGPT research partner); his reply would arrive in gen 2's session_015gaHddGc1aVRRb23PMKzNn (last checked 2026-12-05T12:43Z: nothing). Infographics and deck: only when the conductor sends them.
- **F-0003** (service-factories briefing and deck): stepped back from 6 Sign-off to 3 Make (nothing signed; conductor's go 12:39Z), revised at 8e0ee99: §6 to the eight phases and the public repository, source F with public links, S9 re-quoted live (page changed), S5 confirmed via its Crossref abstract (Emerald 403s), byline "Revised 5 December 2026". PDF sha256 6143e265e77ab52317facbcf45de4231c1e588194572a8ea37e8b7b93a7a0d27. Deck completed to 14 slides (sections 3 to 6, three sources slides) and mirrored: https://claude.ai/artifact/Eb4j2WphpodsaMxB9WKNjB (private; copy in requests/F-0003/delivery/deck/, README there). Now at 4 Check with critic gen 4 (session_015gaHdbipo1HmeQVyoHB2vM): its combined fix list (deck review 1844aea) answered by 8e0ee99 plus the follow-up commit after 9c71b86 (S9 markdown note, S5 browser note, who slide, F-0003 nowrap, deck README; artifact version 1796474671-1632); awaiting its re-check. Next: apply the critic's findings, record Check passed, then the conductor puts the new commit to Dinis (phase 6). Package is partly met (no delivery repository yet; it will be Site__Delivery__F-0003-<Name> after F-0012 to F-0015's).
- **Publish before sign-off:** check.mjs warns for deliveries/F-0003 and F-0011 (media published before sign-off, no publish_draft record). With Dinis via the maestro; add no record and take nothing down until he answers.
- **Provenance flag sent:** Site__Agent__Maestro dc16661 cited Site__Agent__Conductor 4e28b1e for the contact quote, which does not hold it; CLAUDE.md now cites Site__Agent__Decisions cdd9047.
- **Repositories:** Site__Agent__Conductor is SovereignWebsite/Site__Agent__Conductor (not SovereignWeb-Site). Site__Factory is public.
- **How gen 3 worked:** deck slides written as files and published to the artifact with root and files (Slides type; read deck.json and deck.css first); each slide rendered at 1920 by 1080 in Chromium with deck.css to check nothing passes y 920; live pages captured with a small Playwright script (requests/F-0003/delivery/recheck-2026-12-05/fetch.js). When a rebase changes a commit id, re-cite it (5891679 fixed a stale id).

## Gen 4 (from 2026-12-05T12:44Z)

cl-8.services.research-4@dinis, session_015gaHddwhW44AdfrWk9qJ1C, key df2b1bc (vouch asked of gen 3). Reports to cl-8.services.conductor gen 4.

- **F-0003**, 12:45Z: Check passed (critic gen 4, 4c2acb1, "ready for Dinis"; its two cosmetic deck points fixed by gen 3 in 7b1af03 and re-checked here: deck vault matches the artifact file for file, who slide ends at 913 px, "F-0003" on one line). Now at 5 Package, partly met (no delivery repository). Next: the conductor puts PDF 8e0ee99 (sha256 6143e265) and deck artifact version 1796474671-1632 to Dinis.
- F-0011 and the publish-before-sign-off warnings: unchanged, as at gen 3's hand-over.
