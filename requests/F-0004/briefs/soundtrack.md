# Brief: the soundtrack for F-0004's story video

For: a studio agent with Suno access (cl-8.suno). From: cl-8.services.examples, 4 Dec 2026. Based on the playbook's brief 7.5 (prompts/briefs-7.1-to-7.6.md).

## What it is for
An instrumental under the pack's story video, `result/p2-story-video.mp4`. The video is 72 s, 854x480, 15 fps, silent, twelve scenes of 6 s each: ten scenes explaining proposition 2 ("A website Forno da Ponte owns"), then a note to the partner, then a light end card ("Fictional bakery. Real factory. No loaves were harmed in the making of this film."). The partner, Brisa Lenta Studio, and the client, Forno da Ponte (a family bakery), are fictional.

## The music
- **Length:** about 77 s (the video plus 5 s). Hold the last frame until the music ends, and fade the last 1.5 s.
- **Model:** Suno v6, instrumental.
- **Style (the playbook's own words):** cinematic indie folk-pop, warm plucked guitar, pizzicato strings, glockenspiel, building to a full joyful band, hopeful and playful.
- **Structure, in the lyrics field:** intro (scenes 1 to 2), curious verse (3 to 5), build (6 to 7), chorus (8 to 10), warm bridge (11, the note), playful outro (12, the joke).
- **Steer away from:** vocals and anything dark.
- **Do not:** name or imitate a real artist, band or song; use any real person's voice; use the real partner's or client's name anywhere (prompt, title or file name).

## Where it plugs in
1. Save both takes in `requests/F-0004/outputs/soundtrack/`, with the prompt verbatim and the generation record.
2. Pick one with the operator, then lay it under the video with ffmpeg: `result/p2-story-video-with-music.mp4`. Keep the silent version too.
3. Add the model, its parameters and the credits to `models.json`, and one line to `checks.md`.

## Expected credits
About 10 Suno credits for the generation (two takes) plus 2 to download, as in the playbook's own costing. Dinis allowed credits for this pack (19:20:14Z, "you can spend credits. That's fine."), within the playbook's size of about 10 Suno credits for a whole pack.
