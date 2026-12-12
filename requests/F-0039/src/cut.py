# Builds a frame spec for one video from its script (scripts/<v>.txt: "[shot | seconds]" then the narration) and its
# picture list (specs/<v>-pictures.json: one entry per script block, in order; an entry may split its block between
# several pictures). Captions come from the narration,
# split at sentences (and at commas or colons when a sentence is long), timed by word count inside each shot until the
# voice exists; with the voice, re-time from the audio. Made by cl-8.services.visualisation-3@dinis for F-0039.
#   python3 -I cut.py <script.txt> <pictures.json> <out-spec.json>
import json, re, sys

script, pictures, out = sys.argv[1:4]
blocks = []
for line in open(script, encoding='utf-8'):
    line = line.rstrip('\n')
    if line.startswith('#') or not line.strip():
        continue
    m = re.match(r'^\[(.+?)\|\s*([\d.]+)\s*\]$', line)
    if m:
        blocks.append({'label': m.group(1).strip(), 'secs': float(m.group(2)), 'text': ''})
    else:
        blocks[-1]['text'] = (blocks[-1]['text'] + ' ' + line.strip()).strip()
for b in blocks:  # a [bracketed] note inside the narration (a slot, a direction) is not spoken, so not captioned
    b['text'] = re.sub(r'\s*\[[^\]]*\]', '', b['text']).strip()

pics = json.load(open(pictures, encoding='utf-8'))
assert len(pics['shots']) == len(blocks), f"{len(pics['shots'])} pictures for {len(blocks)} script blocks"

MAX = 12  # words per caption, so a caption stays within two lines


def pieces(text):
    out = []
    for sent in re.split(r'(?<=[.!?])\s+|(?<=[.!?]["”])\s+', text):  # only at a stop then a space: "three.js" stays whole
        sent = sent.strip()
        if len(sent.split()) <= MAX:
            out.append(sent)
            continue
        part = ''
        for chunk in re.split(r'(?<=[,:;])\s+', sent):
            if part and len((part + ' ' + chunk).split()) > MAX:
                out.append(part)
                part = chunk
            else:
                part = (part + ' ' + chunk).strip()
        if part:
            out.append(part)
    return out


shots, captions, t = [], [], 0.0
for b, p in zip(blocks, pics['shots']):
    # a block's picture may be {"split": [pictures], "w": [weights]}: the block's time divided between them in order
    parts = p['split'] if 'split' in p else [p]
    ws = p.get('w') or [1] * len(parts)
    u = t
    for q, w in zip(parts, ws):
        d = b['secs'] * w / sum(ws)
        shot = dict(q)
        shot['from'], shot['to'] = round(u, 3), round(u + d, 3)
        shot['script'] = b['label']
        shots.append(shot)
        u += d
    if b['text']:
        ps = pieces(b['text'])
        words = [len(x.split()) for x in ps]
        a, z = t + 0.3, t + b['secs'] - 0.3
        k = (z - a) / sum(words)
        for x, w in zip(ps, words):
            captions.append({'from': round(a, 3), 'to': round(a + w * k, 3), 'text': x})
            a += w * k
    t += b['secs']

spec = {'note': pics.get('note', ''), 'shots': shots, 'captions': captions}
for key in ('disclaimer', 'credit'):
    if key in pics:
        spec[key] = pics[key]
json.dump(spec, open(out, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(out, len(shots), 'shots', len(captions), 'captions', round(t, 1), 's')
