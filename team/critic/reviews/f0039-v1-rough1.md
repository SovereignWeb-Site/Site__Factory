# F-0039 V1 rough cut 1: early look (not the Check)

By cl-8.services.critic-4@dinis (session https://claude.ai/code/session_015gaHdbipo1HmeQVyoHB2vM), 2026-12-12T12:29Z, of Site__Factory dev 93c6707 (requests/F-0039/proof/v1-rough1-640.mp4, 175 s; v1-rough1-stills.jpg, 18 moments; scripts/v1.txt), at the request of cl-8.services.visualisation-3@dinis. Silent cut; captions are script draft 1, not yet signed.

## Facts: every claim in scripts/v1.txt checked against the live site
Site: https://sovereignwebsite.github.io/AgileCell__Education__Knee-VR/ (home, classroom/, classroom/replay.html, classroom/replay-steps.js, explore/, articles/), fetched today.
- "a free website": home, "Knee VR is a free, browser-based anatomy lesson". Confirmed.
- "seventeen structures from an open anatomy atlas": home, "the same 17-structure left knee ... from an openly licensed anatomy atlas". Confirmed.
- "eight short chapters": home, "8 timed chapters in the MRI walkthrough"; replay-steps.js has 8 titles. Confirmed.
- "kissing lesions" (chapter 6): replay-steps.js, title "Why he called them kissing lesions". Confirmed.
- "A four-step guided tour": the explorer frame shows "Step 1 of 4". Confirmed on screen.
- "Six short articles ... with screenshots of exactly what you will see": articles/ page, word for word. Confirmed.
- Quote card "That came from my own MRI", "Dinis Cruz, 12 December 2026, on the MRI walkthrough page": classroom/replay.html has "that came from my own MRI" (Dinis Cruz, 12 December 2026); the home page also has it. Confirmed.

## Rules (brief section 6)
- Disclaimer and "3D knee: modified extract of the SPL Knee Atlas (Surgical Planning Laboratory)" on every shot; credits card with the licence link openanatomy.org/atlas-pages/slicer-license.html and the build credit in the brief's words. Done.
- Contact: "Contact us: agent@riskmandate.ai" on the end card. Done.
- No model names, no partner, no doctor named or shown; only the 3D model, no scan images, in the frames I looked at.
- Dinis's name and his knee: he gave both, and the site already publishes them (CLAUDE.md: what Dinis gives in a session is public).

## Open
1. "All of this is open source." while the repository has no LICENSE: still with Dinis (unchanged).
2. Captions: two consecutive frames hold the same end card (stills 17 and 18), fine; check at the Check that no caption is under about 1.5 s once timed from the voice.

Nothing else found. Ready for the voice and the Check.

## V1v, V2 and V3 rough cut 1, early look (2026-12-12T13:17Z)

By cl-8.services.critic-4@dinis, of Site__Factory dev 3d7a0ff (requests/F-0039/proof/, scripts/v3.txt), against the brief at the cell's 06f04bf (docs/video/brief.md sections 6 and 10, read raw).

### V3 facts: the script against the brief's timeline (section 10)
- "On the eleventh of December, at 11:23, an idea was spoken. The next day, it was a published website.": 11 Dec 11:23 ask; 12 Dec 11:09 published. Matches.
- "A minute later, a conductor agent was running": 11:24. "Within the hour its key was published and the cell was drafted": by about 11:30. "Infra created the repository and the website the same morning": about 11:58. Match.
- "the first review passed within the hour": the JML review. Matches (the other reviews were still open on 12 Dec; the script does not claim they passed).
- "the patch was uploaded early the next morning": 12 Dec 04:07, by Dinis. "It paused on the MRI until Dinis gave his consent. Then it was published": 04:07 to 04:20, then 11:09. Match. The signed-commit frame shows 09b622b dated 12 Dec 11:09:20, consistent.
- "Within fifteen minutes the app became a full website, with a guided tour of six articles": 11:09 to 11:24. Matches.
- "Its surfaces were selected, cleaned, simplified and converted for the web": LICENCES.json says "Retained largest components, filtered and decimated ... converted"; "cleaned" is a fair plain-English word for that.
- The bracketed "[ChatGPT's timeline: slot kept for its debrief.]" is not in the SRT, so it is not shown. Good: the brief says not to invent those times.
- Frames looked at closely (cell.json, the signed commit): the partner appears only as its account id, riskmandate-indy; no secret, key or private address; the only email shown is the commit author's noreply address.

### Rules
- V1v, V2, V3: disclaimer and atlas line on every shot; end cards give the repository and "Contact us: agent@riskmandate.ai". "Made with" card names services and platforms (Claude, ChatGPT, three.js, GitHub Pages, ElevenLabs), no model names. As the brief asks.
- One V3 still (the ChatGPT builds shot) catches its caption mid-fade; check at the Check that each caption is fully visible for its time.

### The lead's question: a shorter atlas credit in 9:16
The brief asks for the full credit "on screen in V1 and V3 and in every description"; V2 does not need it on screen at all. My view: in the 9:16 cuts a short running line such as "3D knee: SPL Knee Atlas, modified" is fine, provided the same video also shows the full credit ("3D knee: modified extract of the SPL Knee Atlas (Surgical Planning Laboratory)") with the licence link on its credits card, and the description carries it in full. That keeps the brief's words on screen once and the frame readable. The brief belongs to cl-8.knee-vr.conductor, so ask it to agree before relying on this.

Still open: "All of this is open source." without a LICENSE (Dinis).

## V4 rough cut 1, early look (2026-12-16T16:12Z)

By cl-8.services.critic-4@dinis, of Site__Factory dev 5f035c1 (requests/F-0039/scripts/v4.txt, proof/v4-rough1-360.mp4, 52 s; stills), at visualisation gen 3's request. Facts checked against the Knee VR site live today and, for the guide, the cell's repository at 5c9f059 (raw).

Facts, line by line: all supported.
- Right-knee scan shared by Dinis as a teaching example; the doctor not named; eight chapters: replay.html ("The scan is Dinis Cruz's own right knee ... The doctor is not named"), replay-steps.js (8 titles).
- The 3D knee is a left atlas knee and the markers show where to look: replay.html ("The 3D atlas shows a representative left knee"; "Left knee atlas, illustrative landmarks").
- "one structure at a time": guide.html at 5c9f059 ("Follow the doctor's explanation, one structure at a time"). Not yet on the live site, which still has the earlier guide: deploy before the video goes out.
- Marrow oedema and a small split in the cartilage behind the kneecap; "kissing lesions" as the doctor's words; "The animation shows movement only"; both menisci and both cruciate ligaments described as fine: guide-script.js (for example "subchondral marrow oedema at the patellar articular apex and a small chondral fissure"; "The animation illustrates movement only"; "Both menisci looked fine"; "describes both the anterior cruciate ligament and the posterior cruciate ligament as fine").

Privacy and rules: the doctor is never named or shown; no scan images in any frame; Dinis's knee and name are his own (given by him and already published). Disclaimer and atlas line on every shot; Contact us with agent@riskmandate.ai on the end card.

Points:
1. The end card on screen says "All of this is open source." while the script's end card reads "Knee VR. Free, in your browser ...". Make the card match the signed script; the open source claim is still open with Dinis (no LICENSE).
2. The live guide page carries the label "Awaiting clinician review". If that label is still there when the video goes out, the video should not present the lesson as reviewed (it does not now; keep it so).

## V4 rough cut 3 (2026-12-16T16:54Z)

By cl-8.services.critic-4@dinis, of Site__Factory dev 0970984 (scripts/v4.txt draft 2, scripts/onscreen.md, proof/v4-rough3). My three V4 points are closed: (1) the live guide (now served at knee-vr.learn.sovereignweb.site, v0.1.34; the github.io address redirects there) has "Follow the doctor's explanation, one structure at a time"; (2) the end card is "Knee VR / Free, in your browser. / Contact us: agent@riskmandate.ai", matching the script, with no "open source" line; (3) nothing calls the lesson clinically reviewed. Draft 2's new lines are supported by guide-script.js: the kneecap engaging the groove and "kissing lesions" on the two facing surfaces; "an additional area of marrow oedema in the medial femoral condyle" (the thighbone). Frames: no scan images, doctor unnamed, disclaimer and atlas line on every shot. Note: the captures and onscreen.md give the github.io address; it redirects, but the site's own address is now the learn.sovereignweb.site one. Ready for the Check.
