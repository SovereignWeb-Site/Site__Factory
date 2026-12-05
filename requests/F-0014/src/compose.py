#!/usr/bin/env python3
"""Compose a captioned video from recorded frames.
Usage: python3 -I compose.py <captions.json> <frames-dir> <out.mp4>
captions.json: {"title": [..lines], "end": [..lines], "label": "...", "captions": [{"from": s, "to": s, "text": "..."}]}
Frames are 1280x720 JPEGs at 30 fps. Output: H.264 CRF 18, yuv420p, 30 fps, no audio."""
import json, subprocess, sys, os, tempfile

FONT = '/usr/share/fonts/opentype/inter/Inter-Medium.otf'
FONTB = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
for f in (FONT, FONTB):
    if not os.path.exists(f):
        sys.exit('font missing: ' + f)

def esc(s):
    return s.replace('\\', '\\\\').replace(':', '\\:').replace("'", "’").replace('%', '\\%').replace(',', '\\,')

def card(lines, secs, out, tmp, big=54, small=30, gap=68):
    """A still card on the deep teal-black of the views, lines centred."""
    vf = []
    n = len(lines)
    for i, l in enumerate(lines):
        size = big if i == 0 else small
        y = f'(h/2)-{(n - 1) * gap // 2}+{i * gap}-th/2' if i else f'(h/2)-{(n - 1) * gap // 2}-th/2-10'
        vf.append(f"drawtext=fontfile={FONTB if i == 0 else FONT}:text='{esc(l)}':fontsize={size}:fontcolor={'0xF4E9C8' if i == 0 else '0xBFD6D2'}:x=(w-tw)/2:y={y}")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'color=c=0x041012:s=1280x720:r=30:d={secs}', '-vf', ','.join(vf), '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', out], check=True)

def main():
    cfg, frames, out = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]
    tmp = tempfile.mkdtemp()
    card(cfg['title'], 3, f'{tmp}/a.mp4', tmp)
    card(cfg['end'], 3, f'{tmp}/c.mp4', tmp, big=34, small=24, gap=52)
    vf = ['scale=1280:720:flags=lanczos']
    for c in cfg['captions']:
        en = f"gte(t\\,{c['from']})*lt(t\\,{c['to']})"
        vf.append(f"drawtext=fontfile={FONTB}:text='{esc(c['text'])}':fontsize=30:fontcolor=white:box=1:boxcolor=0x041012@0.82:boxborderw=18:x=(w-tw)/2:y={c.get('y', 'h-130')}:enable='{en}'")
    vf.append(f"drawtext=fontfile={FONT}:text='{esc(cfg['label'])}':fontsize=17:fontcolor=0xBFD6D2:box=1:boxcolor=0x041012@0.75:boxborderw=8:x=w-tw-20:y=h-38")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{frames}/f%05d.jpg', '-vf', ','.join(vf), '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', f'{tmp}/b.mp4'], check=True)
    open(f'{tmp}/list.txt', 'w').write(''.join(f"file '{tmp}/{x}.mp4'\n" for x in 'abc'))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/list.txt', '-c', 'copy', '-movflags', '+faststart', out], check=True)
    print('wrote', out)

main()
