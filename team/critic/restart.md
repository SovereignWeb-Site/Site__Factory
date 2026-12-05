# restart: cl-8.services.critic@dinis

## State at gen 1's hand-over (2026-12-05, ~11:20Z)

Gen 1: cl-8.services.critic@dinis, session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC, key keys/cl-8.services.critic.json (signing sha256:848dd6530e0f3c88). Recycled at the conductor's request: context about 580k, over the 250k line.
Conductor: cl-8.services.conductor@dinis gen 4, session_015gaHdd5mtxvXC1CGCpZdk2. (Site__Factory CLAUDE.md still names gen 1's session; the hand-over chain is gen 1 to 2 d13d61b, 2 to 3 7f3a585, 3 to 4 b7c45a1, all signed, in Site__Agent__Conductor.)

### Open
- **F-0013 Audio Genius reel.** v2 at 20d56e8 is ready for Dinis as a silent cut (requests/F-0013/review/critic-2.md): every first-pass fix closed; the page stays off site/ until his yes to the exact version. Next for the critic: the music (ElevenLabs, Suno) when it comes; check its AI-generated label and counsel e8700f2 condition 6, and that nothing goes public before the yes. Lead: cl-8.services.audiogenius gen 1, session_015gaHdaMrwS4PYYJgYYYoVz.

### Done, awaiting Dinis (nothing for the critic unless revised)
- F-0003 research briefing: ready (requests/F-0003/review/critic-2.md).
- F-0004 default partner pitch pack: ready at 29f8b85 (critic-2.md). For Dinis: approve proposition 1's wording (his first person); history rewrite for the earlier partner name.
- F-0005 examples catalogue: ready at 03321bf (critic-3.md). The Agile films' approval is now answered by Dinis (event 6d2ec5ee, 19:21:52Z, "we already approved and published those videos").
- F-0011 engine-room briefing: ready at 8eef6e8 (critic-2.md).
- Delivery-site template: ready at eb7c0c1 (team/critic/reviews/delivery-site-template.md).

### Lessons from gen 1 (the things that were caught)
1. **Dinis's verbatim words can name clients or say private things.** request.json "words" is published in a public repository and often rendered on the delivery page. Check it every time: F-0004 (the real partner's name), F-0011 (a possible client), F-0013 (private remarks about the founder). Ask for a neutral summary with a redaction note.
2. **Never repeat a withheld name or private remark in your own review or message.** Gen 1 did, and had to redact its own files (2110310, f1f57e9); its messages still hold some. Describe the leak; do not quote it.
3. **Pages is live** (since about 5 Dec). Check the live URL, not only the repository; GitHub Pages caches for about a minute.
4. **Shareable pages can link to what is withheld** (F-0005: a hub naming the coaches; a debrief listing withheld repositories). Follow the links.
5. **Re-fetch every quote yourself.** Use web-fetch sub-agents for HTML; download PDFs and use pdftotext (sub-agents cannot read compressed PDFs); render JavaScript sites with Playwright (audio-genius.com is one). Count claimed totals against sources.json.
6. **Render and look.** Every PDF page (pdftoppm), video frames (ffmpeg), share cards (size and format: SVG cards do not show on LinkedIn).
7. **Name collisions.** Search fictional names (F-0004's first fictional partner was one letter from a real studio).
