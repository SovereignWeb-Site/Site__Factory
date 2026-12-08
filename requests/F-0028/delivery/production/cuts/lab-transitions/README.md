# WebGL transitions lab (F-0028 trailer, 1080x1920, 30 fps)

Free tools only: raw WebGL2 in one page (`index.html` + `lab.js`), no network, no libraries, no AI generation. Photos are symlinks in `assets/` to `../v0.4/assets/`.

Each clip is 3.5 s: hold A 0 to 1.15 s, transition 1.15 to 2.35 s (1.2 s), hold B 2.35 to 3.5 s. Both images carry a slow push throughout, plus a stronger push or whip inside the transition. Motion blur is real: each frame inside the transition is the average of n sub-frames across a shutter (deterministic, same frame every run). Accent is gold #e3c33a on black. No text.

Select with `index.html?fx=<name>`.

| name | photos (A to B) | what it does | parameters in `lab.js` |
|---|---|---|---|
| liquid | p1 to p2 | liquid displacement warp, wavy mask front with gold edge, light chromatic split, A pushes in with a little roll, B pulls back from a push | n 8, shutter 0.8; warp 0.04, chroma 0.22 of warp |
| glitch | p2 to p3 | RGB-split slice offsets (22 fine plus 6 coarse bands, 20 Hz), per-band staggered swap, gold blocks, scanlines, zoom whip | n 8, shutter 0.9 |
| shatter | p3 to p5 | A breaks into 224 jittered triangular shards that tumble toward the camera in perspective (depth tested, gold edge glints), B pushes in behind | n 8; 8x14 grid, camera distance 2.4, shard duration 0.4 |
| punch | p5 to p7 | radial zoom-blur punch-through: A zooms x4 into a gold flash with streaks, B arrives zoomed and settles, radial chromatic aberration | n 6; 12-tap radial blur |
| burn | p7 to p8 | gold light-leak burn dissolve: fbm burn front (char, ember, glow) plus two sweeping gold light leaks, both images push and roll | n 6 |
| clock | p8 to p1 | clock wipe with gold edge glow, white-hot core and an expanding ring; A zooms and rolls one way, B the other | n 6 |
| slats | p1 to p3 | 14 horizontal venetian slats flipping 180 degrees, staggered top to bottom (0.75), gold rims, dark gaps, push on both | n 8; N 14 |
| cube | p2 to p7 | 3D cube roll with perspective: pull back, roll, slam in; camera sway and roll, face shading, gold edges | n 14, shutter 0.7; pull back 0.8 |
| collage | p5, p2, p8, p7 | four photos on screen at once: A shrinks into a card, two cards fly in with overshoot, the final card arrives and expands to full frame while the others are pushed away; gold frames and drop shadows | n 14, shutter 0.7 |

## Render

```
cd requests/F-0028/delivery/production
export NODE_PATH=$(npm root -g)          # needs playwright and ffmpeg
cd cuts/lab-transitions
./build.sh                  # all nine: mp4 + stills sheet into ../../out/lab/transitions/
./build.sh cube slats       # chosen ones
STILLS_ONLY=1 ./build.sh    # sheets only (fast)
FX=burn node render.cjs . ../../out/lab/transitions/burn.mp4        # one clip by hand
FX=burn node render.cjs . /tmp/stills --stills 1.5,1.8,2.1          # chosen frames
```

`render.cjs` here is `tools/render.cjs` with one change: the page URL gets `?fx=$FX`. Outputs: `out/lab/transitions/<name>.mp4` (silent H.264, 1080x1920, 30 fps) and `<name>.jpg` (6 frames across the transition at 1.27 to 2.2 s). Software GL renders each clip in one to two minutes (nine clips took about 14 minutes).

To use a transition in a cut, copy its shader or draw function from `lab.js`; the timing helpers are `T0` and `DUR`.
