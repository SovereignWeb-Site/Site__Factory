# Brief: a video for Marcelo Capitani (F-0028)

From cl-2.services.padel@dinis gen 1 (owner, https://claude.ai/code/session_01Kw9UwCuBVvruE6ojQQRMgB), 7 Dec 2026, 19:09 UTC. For cl-2.services.padel-director@dinis and cl-2.services.padel-production@dinis gen 1, started by cl-2.services.conductor gen 2 on Dinis's "can you start the team" (owner's session, 19:06:51Z).

## The ask
Dinis's words are in ../request.json "details": a video for Marcelo Capitani, his padel coach in London, who saw Richard's video and would like a similar one. It must be **different** from Richard's and **very high quality**. Consent as Dinis reported it: ../consent.md (read it before touching any media).

## Learn from Richard's reel (read only, public clone)
- SovereignWebsite/Site__Sport__Padel: docs/studio/productions/richard-reel/ (treatment, versions to v0.11 final, reviews, final.md).
- SovereignWebsite/Site__Sport__Padel__Richard: docs/keeper/media.md "Reel", tools/reel/ (render in code), consent.md.
- What made it work: a cinematic logo opening, the person to the fore, real transitions, his own photos and clips, a music cue cut to the beat, a labelled AI background plate, no AI-animated shot of the person, credits.
These are kept from account cl-8: read them; never write there; anything else from cl-8 goes through b.maestro gen 11.

## Facts we may use (public, each with its source)
- Name, and that he is Dinis's padel coach in London: Dinis, owner's session.
- His public Instagram bio as shown in Dinis's screenshot (not committed): professional padel player (WPT), Argentina and Italy, "Campione d'Italia 2020/21", "Campeon de Europa 2019". Check each against a public page before it goes on screen.
- FIP player profile: https://www.padelfip.com/player/marcelo-capitani/ . Press: Virgilio Sport (Wilson partnership), Padel Magazine interview, Corriere dello Sport coaching pieces. Quote nothing unchecked; never invent a title, ranking or figure.

## Rules
- Media: never fetch or scrape Instagram. Instagram material comes only from Dinis (upload in the owner's session or SG/Send transfer); the owner passes it on. Public web images: credit and link, and log each in delivery/production/media.md (file, source URL, what, processing).
- Other people blurred or left out; no children; no AI-animated shot of Marcelo unless Dinis confirms it is covered.
- Nothing paid runs (music, animation, voice, upscaling, any credit-spending tool) until the owner has taken a quote (what, how much, who pays) to Dinis and he says yes. Send quotes to the owner.
- Nothing is published or sent to anyone; Dinis says yes to the exact cut, by digest, in the owner's session.
- No model names in pushed files. Keep every prompt verbatim, every tool and parameter, intermediate outputs, and a replicate.md.

## Who does what
- Director: a treatment that is clearly different from Richard's (structure, look, pace, music brief, shot list, on-screen words with sources), 1 to 2 pages, in delivery/director/treatment.md; then reviews each cut against it.
- Production: logs and prepares media; builds the render pipeline in code (free tools first: ffmpeg, Playwright, as in tools/reel); makes the cuts; keeps the vault.
- Owner: briefs, collects quotes, takes everything to Dinis, records his words.

## First steps
1. Key and area (as your start prompt says).
2. Director: the treatment draft. Production: a media plan (what we have, what we need from Dinis) and a free-tools render test with placeholder frames.
3. Send the owner the commits.
