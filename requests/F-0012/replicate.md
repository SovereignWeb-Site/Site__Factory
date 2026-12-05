# Replicate F-0012

Needs: ffmpeg 6 with libass, Node with Playwright (Chromium), Python 3 with faster-whisper and cryptography, the Inter font.

1. Get the recording: `echo <token> | python3 -I src/sgsend_get.py <empty dir>` (token from Dinis; never in argv or git).
2. Audio for speech-to-text: `ffmpeg -i IMG_1776.mov -vn -ac 1 -ar 16000 audio16k.wav`.
3. Transcript: `python3 -I src/transcribe.py audio16k.wav medium.en transcript.json` (parameters in models.json).
4. Captions: `python3 -I src/captions.py transcript.json corrections.json captions.ass` (corrections.json lists the speech-to-text fixes).
5. Cards: `NODE_PATH=$(npm root -g) node src/render-cards.js <cards dir>`.
6. Cut: `bash src/assemble.sh IMG_1776.mov captions.ass <cards dir> out.mp4`.
