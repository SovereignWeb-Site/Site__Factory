#!/usr/bin/env python3
"""Track the one moving figure in a clip's frames, for the correction halo (written in code, no model).
Usage: python3 track-figure.py <frames dir (NNNN.jpg, 30 fps)> <first frame> <last frame> <out.json> [--thr 38] [--smooth 5]
Figure = dark pixels (his black kit, luma under --dark) that also moved (grey difference over --thr against the frame 5 before or 5 after), in the
middle rows only (--rows 0.25 0.8); the box is the 5th to 95th percentile of those pixel coordinates, smoothed by a moving average. Chairs and cage posts are
dark but still, so they drop out. Takes with a camera cut are fine: the difference is only ever against a nearby frame. Output: {"first":n,"boxes":{frame:[cx,cy,w,h]}} in image pixels. Check by eye."""
import sys, json, numpy as np, argparse
from PIL import Image, ImageFilter
ap = argparse.ArgumentParser(); ap.add_argument('dir'); ap.add_argument('first', type=int); ap.add_argument('last', type=int); ap.add_argument('out')
ap.add_argument('--thr', type=float, default=22); ap.add_argument('--dark', type=float, default=75); ap.add_argument('--smooth', type=int, default=5); a = ap.parse_args()
ns = list(range(a.first, a.last + 1)); fr = {n: np.asarray(Image.open(f'{a.dir}/{n:04d}.jpg').convert('L').filter(ImageFilter.GaussianBlur(2)), dtype=np.float32) for n in ns}
raw = {}; Hh = next(iter(fr.values())).shape[0]; r0, r1 = int(Hh * .25), int(Hh * .8)
for n in ns:
    d = np.minimum(np.abs(fr[n] - fr[max(a.first, n - 5)]), 255); e = np.abs(fr[n] - fr[min(a.last, n + 5)]); m = (fr[n] < a.dark) & ((d > a.thr) | (e > a.thr)); m[:r0] = False; m[r1:] = False; ys, xs = np.nonzero(m)
    if len(xs) < 150: raw[n] = None; continue
    x0, x1, y0, y1 = np.percentile(xs, 5), np.percentile(xs, 95), np.percentile(ys, 5), np.percentile(ys, 95); raw[n] = [(x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0]
last = None
for n in ns:
    if raw[n] is None: raw[n] = last
    last = raw[n]
boxes = {}; k = a.smooth // 2
for i, n in enumerate(ns):
    w = [raw[m] for m in ns[max(0, i - k): i + k + 1] if raw[m]]; boxes[n] = [round(float(v), 1) for v in np.mean(w, 0)] if w else None
json.dump({'first': a.first, 'last': a.last, 'boxes': boxes}, open(a.out, 'w'))
print(f'tracked {len(ns)} frames -> {a.out}')
