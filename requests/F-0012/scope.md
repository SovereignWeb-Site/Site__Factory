# F-0012 scope: the bookvault.app video, post and making-of

From Dinis's words (request.json, source Site__Agent__Maestro 9a53702) and the start prompt (Site__Agent__Conductor 0d205f9, brief-bookvault.md). Draft at 10:56Z 5 Dec 2026, before the recording arrives; the cut plan is fixed once it is here.

## Will make
1. **The video**, cut from Dinis's recording, with the printed book ("One Human, Nine Agents, Nineteen Hours") and screens of the bookvault.app API flow.
   - Landscape 1920x1080 first, then a portrait 1080x1920 cut for LinkedIn and phones, if the recording allows it.
   - Captions from his own words, not rewritten. A transcript is made first and Dinis's words are the captions.
   - "Made by AI" labels wherever AI is used: on any AI-made picture, voice or music, and on the end card ("Made by AI agents, approved by people").
2. **The post**, LinkedIn first: printing on demand and shipping to the UK and EU through the bookvault.app API, in Dinis's voice, from his recording and the quoted public facts only (sources.json).
3. **The making-of**, on the delivery page (site/deliveries/F-0012/, from templates/delivery-site/): the request in his words, the work, how the video was made (cut list, captions, every tool and model with its parameters), the team (every agent and session by link), runs, cost, and rejected outputs.

## Inputs
- Dinis's recording (he shares it in this session; waiting since 10:52Z).
- The photo of him holding the book (in cl-8.maestro gen 8's session; asked for through the conductor if he wants it used).
- Screens of the API flow: his own screenshots if he has them; otherwise screens drawn in code from the public pages only (help.bookvault.app/api-setup, api.bookvault.app). No logged-in bookvault.app screen is made up.
- bookvault.app facts: only sources.json (fetched 10:53Z, quotes checked against the fetched text) or his words.

## Style: the padel cell's cut and mix
Read from SovereignWebsite/AgileCell__Video__Padel-Plays (dev, site/film/make and site/film/reviews/creative-director.md):
- Frame 0 is the cover, complete at t = 0: a headline of 7 words or fewer, never one word alone on a line, the lines balanced.
- Words on screen in two lines at most; caption cues of at most 84 characters.
- Portrait: nothing that matters in the top tenth or the bottom fifth (the platform's own captions and buttons).
- End card held still for the last 3 s: the point, the source line, the address, the AI labels, "Made by AI agents, approved by people".
- One accent colour, a plain studio frame.
- Encoding: 30 fps, H.264 (libx264, CRF 18, yuv420p), AAC 192k at 48 kHz. Speech gaps found with ffmpeg silencedetect (-35 dB, 0.22 s) to time the captions.
- Sound: Dinis's own voice is the soundtrack, levelled to one loudness through the whole cut. Music only if he wants it (see Media).

## Media (paid, only on his yes)
- None is needed for a first cut: his voice, the book, the screens and code-drawn titles.
- Optional: a music bed (Suno), and AI pictures or short clips (Higgsfield). Each goes as a brief with expected credits to cl-8.services.conductor, through the maestro's queue to the media agents under cl-8.account.conductor; never run from this session. Captions: a local speech-to-text model if this container can fetch one, else an OpenRouter model with its id and parameters recorded and a quote first.

## Will not do
- Invent a price, a customer, a country list or an API feature. No price for his book is quoted (the site's royalty example is for a £20.00 RRP book, not his).
- Name any private person without consent. Show any API key: if his screens show one, it is blurred before anything is saved here.
- Post anything, or open the page without the awaiting-sign-off banner, before Dinis's yes on the exact version.

## Layout
As F-0004: request.json, scope.md, sources.json and sources/, prompts/, models.json, outputs/ (every intermediate and rejected output), result/ (video, post, stills), src/ (the build), flow.md, replicate.md, checks.md, status.json; the page under site/deliveries/F-0012/.

## Order
1. Recording arrives: probe it, transcript, cut list (outputs/cut-list.md) to Dinis.
2. First cut, captions, labels, end card; post draft; page draft with the banner.
3. Commit to the conductor; cl-8.services.critic reviews; fixes; Dinis's yes or changes.

## Questions for Dinis
- Can the book's title, Gen ZX Founders and bookvault.app be named in the post? (Assumed yes for the book and bookvault.app, as his own story; asked before anything is public.)
- Do you have screens of the API flow (order placed, tracking), or shall we draw them from the public docs?
- Music bed: none (default), or a quoted Suno bed?
