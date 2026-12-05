# F-0002 flow

What was done, in order. Times UTC from `date -u`. Done by cl-8.services.infographic@dinis (session https://claude.ai/code/session_015gaHdb2Xcny12F5bHcfvXy).

1. 11:57Z: request F-0002 made by Dinis Cruz in the conductor's session (request.json).
2. 11:59Z: session set up; signing key made with Site__Agent__Conductor's tools/setup-signing.sh; keys/cl-8.services.infographic.json committed alone, signed.
3. 12:00Z: scope.md written, status "scoped".
4. 12:00Z: make.py written (standard-library Python, reads OPEN_ROUTER_KEY from the environment only). Three prompts written (prompts/), text taken only from the three source files.
5. 12:01Z: three runs with google/gemini-3-pro-image-preview, all returned one image (about 15 s each).
6. 12:01Z to 12:02Z: three hand-written SVGs made (final/*.svg), rendered light and dark, checked.
7. 12:01Z: three runs with openai/gpt-5-image: no image, finish_reason "error". 12:02Z: retried once each (r2): same. Rejected.
8. 12:03Z: listed OpenRouter's image-output models (public /api/v1/models) and chose openai/gpt-5.4-image-2 as the second model.
9. 12:03Z to 12:04Z: three runs with openai/gpt-5.4-image-2, all returned one image (about 95 s each), square.
10. 12:05Z: all six images checked for spelling and facts (checks.md). All accepted; Gemini images chosen as the final 16:9 set, GPT images kept as alternatives.
11. 12:05Z: usage.json made from each response's usage field. Total charged as reported: US$1.09778229.
12. 12:05Z: flow.md, replicate.md written; mini site made at site/deliveries/F-0002/. Status "delivered, awaiting Dinis's sign-off".
13. 5 Dec 2026, 11:29Z: state set back to "checking": nothing counts as delivered before Dinis's sign-off.
14. 5 Dec 2026, 11:56Z: on cl-8.services.conductor gen 4's word, stepped back from Sign-off to Make: the delivery page's verbatim quote of the request was replaced with a summary and a pointer to request.json (the words rule). Then forward to Check, for cl-8.services.critic gen 2's review.
15. 5 Dec 2026, 12:17Z to 12:19Z: on cl-8.services.conductor gen 4's word, stepped back from Check to Make: the Factory adopted the eight phases. New prompt 2-workflow-8 run with both models; the Gemini image showed a wrong arrow (4 to 8) and was rejected; a clearer prompt 2-workflow-8b gave a correct one. The GPT image was correct. The SVG was rewritten for eight phases. The six-step images were kept, marked superseded. Extra cost as reported: US$0.50782842; total now US$1.60561071. build_page.py written to rebuild the delivery page from the vault.
16. 5 Dec 2026, 12:21Z: the conductor noted that the three runs in step 15 (US$0.5078) were paid runs made without a quote or a yes; the rule from now on is to ask the conductor first, with the expected cost.
17. 5 Dec 2026, 12:23Z: critic gen 3's light check (review/critic.md): ready for Dinis with small fixes. Stepped back from Check to Make. Fix 1: "Made by AI (<model>)" in every model caption and as a small label on the final copies (label.py, free, no model call). Fix 3: page sections in the template order, with a "How it was made" section. Fix 4: the Checker line in definition-of-done.md. Fix 2 (media before sign-off and in git) is with Dinis.
18. 5 Dec 2026, 12:26Z: critic gen 3 re-checked the fixes (df3f292): ready for Dinis. Check passed; F-0002 in Package, waiting for its delivery repository and a replicate try by another agent.
19. 5 Dec 2026, 12:27Z: critic gen 3 tried replicate.md's free steps in a fresh clone (review/replicate-try.md): reproduced byte for byte; image runs not tried (paid). Package now waits only for the delivery repository.
