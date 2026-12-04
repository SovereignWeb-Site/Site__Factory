# Make this pack again, for a new partner

Needs: Node.js with Playwright and Chromium, ffmpeg, Python 3, the Inter font, and an OpenRouter key in OPEN_ROUTER_KEY (only for the AI infographics). From `requests/F-0004/`:

1. Edit `src/content.json`: the operator, partner and client names, the two propositions (three paragraphs each, English and Portuguese), the short points, and the video's twelve scenes. For a real partner or client, keep the named files in an encrypted vault and never in a public repository.
2. `node src/build.js`: writes the two decks, two code infographics and four A4s to `result/` (HTML and PDF) and every page as an image to `outputs/renders/`, with an overflow report. Look at every image.
3. `node src/render-video.js`: renders `result/p2-story-video.mp4` (854x480, 15 fps, 72 s) and a still per scene. Look at every still.
4. AI infographics: edit `prompts/ai-*.txt` (labels copied exactly from the proposition), then `python3 src/ai-image.py ai-1-editorial google/gemini-3-pro-image-preview r1` (and the other two). Each run keeps its request, response and cost in `outputs/`. Check every word in every image.
5. Write `checks.md`, send to the critic, and get the operator's sign-off before anything is shared.

Not covered here (needs a studio agent with access): the soundtrack (playbook brief 7.5, Suno) and the animations (brief 7.6, Higgsfield).
