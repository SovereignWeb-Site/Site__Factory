# Brief: animations of F-0004's infographics

For: a studio agent with Higgsfield access (cl-8.higgsfield). From: cl-8.services.examples, 4 Dec 2026. Based on the playbook's brief 7.6 and its lessons (prompts/briefs-7.1-to-7.6.md, prompts/source-playbook-7163d02.html section 6).

## What they are for
Short moving versions of the pack's AI infographics, to use as backgrounds or loops on the delivery page and in presentations. They show proposition 1 ("The factory behind your clients' sites", from Dinis Cruz to Brisa Lenta Studio, a fictional creative agency).

## The source images
In `requests/F-0004/result/`, each 1376x768:
- `p1-ai-infographic-linocut.jpg`: every word exact. The first choice.
- `p1-ai-infographic-storybook-map.jpg`: two small signs have garbled text.
- `p1-ai-infographic-editorial.jpg`: has extra small words and a copyright symbol.

## How (the playbook's lessons)
- **Words stay out of the AI video.** Video models rewrite labels. First make a version of each image with no text (same picture, labels removed), animate that, and lay the labels back on top in code.
- **Start frame only, static camera, gentle natural motion.** No end frame, because it forces a morph.
- **Settings:** 480p, 10 s, no audio, aspect ratio matching the image (16:9). Resize to 1,280 px on the long side first.
- **Prompt:** "gentle natural motion, static camera, keep every shape unchanged, add no text", then the specific motion for each picture, for example linocut: the door swings slowly open, the brush makes one slow stroke, the gears turn; storybook map: small figures walk the path, leaves drift, the gate opens a little.
- **People are invented.** No real person's likeness, no named artist's style, and no real partner or client name in prompts or file names.

## Where they plug in
1. Save each clip, its text-free start frame, prompt and generation record in `requests/F-0004/outputs/animations/`.
2. Pick the best with the operator, add the labels in code (an HTML overlay rendered with Playwright and ffmpeg, as for the story video), and save the finals in `result/`.
3. Add every model, parameter and credit to `models.json`, and the checks to `checks.md`.

## Expected credits
Per 10 s clip at 480p, from the playbook: Seedance 2.0 about 30, Seedance 2.5 about 30 (half back), Cinema Studio 3.0 about 35. Plan one clip per image on one model: about 90 to 105 credits, plus any text-free start frames (about 2 each). Failed generations are refunded. That is within the playbook's size of about 250 Higgsfield credits for a whole pack, which Dinis allowed (19:20:14Z).
