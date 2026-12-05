# Make it again

Needs: Node 18+, Playwright with Chromium, ffmpeg, Python 3, the fonts Inter Display, Inter, Bitstream Charter and JetBrains Mono.

```
cd requests/F-0013
mkdir -p /tmp/f13/cap /tmp/f13/cards
node src/capture.js /tmp/f13/cap                      # the site's sections, cookies rejected
node src/render-cards.js src/cards.json /tmp/f13/cap /tmp/f13/cards
python3 src/make-reel.py src/cards.json /tmp/f13/cards /tmp/f13/reel.mp4
```

The site may have changed since 11:01Z on 5 Dec 2026: compare the new text with sources/ before reusing any quote. The script is src/cards.json; every line on screen is listed there with the source it comes from.
