#!/usr/bin/env python3
"""Join the card PNGs into the portrait reel: a slow push-in on each card, 0.4 s cross-fades,
the end card held still. Silent until a music track is chosen (Dinis listens first).
Usage: python3 make-reel.py <cards.json> <cards-dir> <out.mp4>
Encoding per the padel cell's style: 30 fps, H.264 libx264 CRF 18, yuv420p."""
import json, subprocess, sys

cards_file, cards_dir, out = sys.argv[1:4]
cards = json.load(open(cards_file))["cards"]
FPS, XF = 30, 0.4
inputs, filters = [], []
for i, c in enumerate(cards):
    d = c["secs"] + (XF if i < len(cards) - 1 else 0)
    inputs += ["-loop", "1", "-t", f"{d}", "-i", f"{cards_dir}/{c['id']}.png"]
    n = int(d * FPS)
    if i == len(cards) - 1:
        # end card: still, so it reads as a held frame for its last 3 s
        filters.append(f"[{i}:v]scale=1080:1920,fps={FPS},format=yuv420p,setsar=1[v{i}]")
    else:
        # gentle push-in, 1.00 to 1.04, drawn at 2x then scaled down so it does not shimmer
        filters.append(
            f"[{i}:v]scale=2160:3840,zoompan=z='1+0.04*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
            f":d={n}:s=1080x1920:fps={FPS},format=yuv420p,setsar=1[v{i}]")
prev, t = "v0", 0.0
for i in range(1, len(cards)):
    t += cards[i - 1]["secs"]
    filters.append(f"[{prev}][v{i}]xfade=transition=fade:duration={XF}:offset={t - 0 if i == 1 else t:.3f}[x{i}]")
    prev = f"x{i}"
cmd = ["ffmpeg", "-loglevel", "error", "-y", *inputs, "-filter_complex", ";".join(filters), "-map", f"[{prev}]",
       "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p", "-r", str(FPS),
       "-movflags", "+faststart", out]
subprocess.run(cmd, check=True)
print(out, "total", sum(c["secs"] for c in cards), "s")
