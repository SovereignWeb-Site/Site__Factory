#!/usr/bin/env python3
"""Trace a logo (light marks on a dark ground) to a clean SVG, in code.
Usage: python3 trace-logo.py <in.jpg|png> <out.svg> [--threshold 0.45] [--colour "#c9a24b"] [--scale 2] [--turd 8] [--invert] [--keep-bg]
Steps: grey -> upscale (Lanczos, --scale) -> light blur -> threshold -> potrace (pure-python port, 'potracer') -> one <path> in --colour.
Output has a transparent background (no black rectangle) unless --keep-bg. Flat single colour; for the gold crown the director may later
split it into layers by threshold bands (run twice with different thresholds). Parameters are printed so a run can be logged."""
import sys, argparse, numpy as np
from PIL import Image, ImageFilter
import potrace
ap = argparse.ArgumentParser(); ap.add_argument('inp'); ap.add_argument('out')
ap.add_argument('--threshold', type=float, default=0.45); ap.add_argument('--colour', default='#c9a24b'); ap.add_argument('--scale', type=float, default=2.0)
ap.add_argument('--turd', type=int, default=8); ap.add_argument('--invert', action='store_true'); ap.add_argument('--keep-bg', action='store_true')
ap.add_argument('--bg', default='#000000'); a = ap.parse_args()
im = Image.open(a.inp).convert('L'); w, h = im.size
im = im.resize((round(w * a.scale), round(h * a.scale)), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))
g = np.asarray(im, dtype=np.float32) / 255.0
mask = (g < a.threshold) if a.invert else (g > a.threshold)
bm = potrace.Bitmap(~mask); pl = bm.trace(turdsize=a.turd, turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY, alphamax=1.0, opticurve=True, opttolerance=0.2)
d = []
for c in pl:
    s = c.start_point; d.append(f'M{s.x:.2f},{s.y:.2f}')
    for seg in c.segments:
        if seg.is_corner: d.append(f'L{seg.c.x:.2f},{seg.c.y:.2f}L{seg.end_point.x:.2f},{seg.end_point.y:.2f}')
        else: d.append(f'C{seg.c1.x:.2f},{seg.c1.y:.2f} {seg.c2.x:.2f},{seg.c2.y:.2f} {seg.end_point.x:.2f},{seg.end_point.y:.2f}')
    d.append('Z')
W, H = im.size
bg = f'<rect width="{W}" height="{H}" fill="{a.bg}"/>' if a.keep_bg else ''
open(a.out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{bg}<path fill="{a.colour}" fill-rule="evenodd" d="{"".join(d)}"/></svg>\n')
print(f'traced {a.inp} ({w}x{h}) -> {a.out} ({W}x{H}); curves {len(pl)}; threshold {a.threshold}; scale {a.scale}; turd {a.turd}; colour {a.colour}; invert {a.invert}')
