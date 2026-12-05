#!/usr/bin/env python3
"""Fit recorded frames and captions to a narration file (prompts/voice-*.txt).
Usage: python3 -I timeline.py <narration.txt> <frames-dir> <segments.json> <out-frames-dir> <captions-base.json> <captions-out.json>
A shot recorded as a still (one screenshot repeated) is stretched or cut to the narration's seconds; a moving shot keeps
its frames (the narration must fit in it). Captions are the narration's own words, split at sentence or clause ends into
lines of at most 62 characters, each shown for a share of its shot by word count; the result also lists each shot's
start, for placing the voice clips."""
import json, os, re, shutil, sys
narr, frames, segs, out, base, capout = sys.argv[1:7]
FPS = 30
shots = []
for m in re.finditer(r'^\[(.+?)\s*\|\s*([\d.]+)\]\s*\n(.+?)(?=\n\s*\n|\n\[|\Z)', open(narr).read(), re.M | re.S):
    shots.append({'label': m.group(1).strip(), 'secs': float(m.group(2)), 'text': ' '.join(m.group(3).split())})
seg = {s['label']: s for s in json.load(open(segs))['seg']}
os.makedirs(out, exist_ok=True)
for f in os.listdir(out): os.remove(os.path.join(out, f))
n, caps, starts = 0, [], []
def chunks(t, lim=62):
    """Pack words into lines of at most lim characters; end a line at a sentence end once it is 16 characters long,
    and when a line fills, break at its last comma or colon if that falls after its first third."""
    lines, cur = [], []
    for w in t.split():
        if cur and len(' '.join(cur + [w])) > lim:
            k = max([i for i, x in enumerate(cur) if x[-1] in ',:;' and len(' '.join(cur[:i + 1])) > lim // 3] or [len(cur) - 1])
            lines.append(' '.join(cur[:k + 1])); cur = cur[k + 1:]
        cur.append(w)
        if w[-1] in '.?!' and len(' '.join(cur)) >= 16: lines.append(' '.join(cur)); cur = []
    if cur: lines.append(' '.join(cur))
    return lines
for sh in shots:
    s = seg[sh['label']]; a, b = round(s['from'] * FPS), round(s['to'] * FPS)
    moving = len(set(os.path.getsize(f'{frames}/f{i:05d}.jpg') for i in range(a, min(b, a + 10)))) > 1
    want = b - a if moving else round(sh['secs'] * FPS)
    t0 = n / FPS; starts.append({'label': sh['label'], 'at': round(t0, 2), 'secs': want / FPS})
    for k in range(want):
        src = f'{frames}/f{(a + k if moving else a):05d}.jpg'
        shutil.copyfile(src, f'{out}/f{n:05d}.jpg'); n += 1
    lines = chunks(sh['text']); words = [len(l.split()) for l in lines]; tot = sum(words); t = t0; span = min(want / FPS, sh['secs'])
    for l, w in zip(lines, words):
        d = span * w / tot; caps.append({'from': round(t, 2), 'to': round(t + d, 2), 'text': l}); t += d
cfg = json.load(open(base)); cfg['captions'] = caps; cfg['shots'] = starts
json.dump(cfg, open(capout, 'w'), indent=1, ensure_ascii=False)
print(f'{n} frames, {n / FPS:.1f} s, {len(caps)} captions')
