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
